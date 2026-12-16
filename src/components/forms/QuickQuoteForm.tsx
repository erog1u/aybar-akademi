"use client";

import { pushQuoteEvent } from "@/components/layout/CookieConsent";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { CircleAlert } from "lucide-react";
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";
import { rememberQuoteSave, rememberQuoteUrl } from "@/lib/lastQuote";
import { BASE_PATH, getWhatsAppUrl, siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/layout/PageHero";
import {
  sanitizeText,
  validateName,
  validateTurkishPhoneNumber,
} from "@/lib/security";

const FORMATS = ["Yüz yüze", "Online"] as const;

type FieldKey =
  | "student"
  | "parent"
  | "level"
  | "district"
  | "format"
  | "lessons"
  | "phone";

/** Sayfadaki sıra; ilk hatalı alana kaydırmak için. */
const FIELD_ORDER: FieldKey[] = ["student", "parent", "level", "district", "format", "lessons", "phone"];

const EMPTY_ERRORS: Partial<Record<FieldKey, string>> = {};

export default function QuickQuoteForm() {
  const [student, setStudent] = useState("");
  const [parent, setParent] = useState("");
  const [level, setLevel] = useState("");
  const [district, setDistrict] = useState("");
  const [format, setFormat] = useState("");
  const [lessons, setLessons] = useState("");
  const [phone, setPhone] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [errors, setErrors] = useState(EMPTY_ERRORS);
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const lastOpenedAt = useRef(0);

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Partial<Record<FieldKey, string>> = {};
    const studentCheck = validateName(student, true);
    const parentCheck = validateName(parent, false); // yetişkin öğrenci veli adı yazmaz (KVKK metni 2-A)
    const levelCheck = sanitizeText(level, 80);
    const districtCheck = sanitizeText(district, 80);
    const lessonsCheck = sanitizeText(lessons, 200);
    const phoneCheck = validateTurkishPhoneNumber(phone, true);

    if (!studentCheck.isValid) next.student = studentCheck.error;
    if (!parentCheck.isValid) next.parent = parentCheck.error;
    if (!levelCheck) next.level = "Öğrencinin sınıf düzeyini ya da yaşını yazınız.";
    if (!districtCheck) next.district = "İlçe veya semt yazınız.";
    if (format !== "Yüz yüze" && format !== "Online") {
      next.format = "Yüz yüze ya da online seçiniz.";
    }
    if (!lessonsCheck) next.lessons = "Talep edilen dersleri yazınız.";
    if (!phoneCheck.isValid) next.phone = phoneCheck.error;

    flushSync(() => setErrors(next)); // uyarı metni çizilsin ki kaydırma doğru yere gitsin
    const firstError = FIELD_ORDER.find((key) => next[key]);
    if (firstError) {
      // Hatalı ilk alana kaydır ve imleci oraya getir.
      const field = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstError}"]`);
      field?.querySelector("input")?.focus({ preventScroll: true });
      field?.scrollIntoView({ block: "center", behavior: "instant" });
      return;
    }

    const message = [
      "Merhaba, hızlı teklif almak istiyorum.",
      "",
      `Öğrenci Adı Soyadı: ${studentCheck.cleanValue}`,
      ...(parentCheck.cleanValue ? [`Veli Adı Soyadı: ${parentCheck.cleanValue}`] : []),
      `Öğrenci Sınıf Düzeyi ya da Yaşı: ${levelCheck}`,
      `İlçe/Semt: ${districtCheck}`,
      `Yüz yüze mi online mı?: ${format}`,
      `Talep Edilen Ders(ler): ${lessonsCheck}`,
      `İletişim Numarası: ${phoneCheck.display}`,
    ].join("\n");

    const url = getWhatsAppUrl(message);
    // Çift tıklama iki sekme açmasın; bağlantı pencere engellendiğinde de çalışır.
    if (Date.now() - lastOpenedAt.current < 3000) return;
    lastOpenedAt.current = Date.now();
    pushQuoteEvent(parentCheck.cleanValue || studentCheck.cleanValue, phoneCheck.normalized); // yalnız çerez onayı varsa
    // Talep yönetim paneline de kaydedilir; kayıt başarısız olsa da WhatsApp mesajı açılır.
    rememberQuoteSave(fetch(`${BASE_PATH}/api/talep`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        student: studentCheck.cleanValue, parent: parentCheck.cleanValue, level: levelCheck, district: districtCheck,
        format, lessons: lessonsCheck, phone: phoneCheck.display, smsConsent,
      }),
    }).then((response) => response.ok, () => false));
    window.open(url, "_blank", "noopener,noreferrer");
    rememberQuoteUrl(url);
    router.push("/tesekkurler/");
  };

  const fieldClass =
    "mt-1 w-full min-h-12 rounded-xl border border-cobalt-900/15 bg-white px-3 text-base text-ink outline-none focus:border-cobalt-700 focus:ring-2 focus:ring-cobalt-700/20";

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-4" noValidate>
      <p className="text-sm text-ink-muted"><span className="font-bold text-crimson-700">*</span> işaretli alanlar zorunludur.</p>
      <Field name="student" label="Öğrenci Adı Soyadı" error={errors.student}>
        <input className={fieldClass} value={student} onChange={(e) => setStudent(e.target.value)} autoComplete="off" required />
      </Field>
      <Field name="parent" required={false} label="Veli Adı Soyadı (öğrenci 18 yaşından küçükse)" error={errors.parent}>
        <input className={fieldClass} value={parent} onChange={(e) => setParent(e.target.value)} autoComplete="name" />
      </Field>
      <Field name="level" label="Öğrenci Sınıf Düzeyi ya da Yaşı" error={errors.level}>
        <input className={fieldClass} value={level} onChange={(e) => setLevel(e.target.value)} required />
      </Field>
      <Field name="district" label="İlçe/Semt" error={errors.district}>
        <input className={fieldClass} value={district} onChange={(e) => setDistrict(e.target.value)} required />
      </Field>
      <Field name="format" label="Yüz yüze mi online mı?" error={errors.format} group>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {FORMATS.map((item) => (
            <label
              key={item}
              className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-3 text-sm font-bold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cobalt-700 ${
                format === item
                  ? "border-crimson-600 bg-crimson-50 text-crimson-700"
                  : "border-cobalt-900/15 bg-white text-ink"
              }`}
            >
              <input
                type="radio"
                name="format"
                className="sr-only"
                checked={format === item}
                onChange={() => setFormat(item)}
              />
              {item}
            </label>
          ))}
        </div>
      </Field>
      <Field name="lessons" label="Talep Edilen Ders(ler)" error={errors.lessons}>
        <input className={fieldClass} value={lessons} onChange={(e) => setLessons(e.target.value)} required />
      </Field>
      <Field name="phone" label="İletişim Numarası" error={errors.phone}>
        <input
          className={fieldClass}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          inputMode="tel"
          autoComplete="tel"
          placeholder="05xx xxx xx xx"
          required
        />
      </Field>
      {/* İsteğe bağlı; işaretsiz gelir. Onay metni avukat metnidir (/ticari-elektronik-ileti-onayi/). */}
      <label className="flex gap-3 text-xs leading-relaxed text-ink-muted">
        <input
          type="checkbox"
          checked={smsConsent}
          onChange={(e) => setSmsConsent(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-cobalt-700"
        />
        <span>
          <Link href="/ticari-elektronik-ileti-onayi/" className="font-bold text-crimson-700 underline">
            Ticari Elektronik İleti Onay Metni
          </Link>
          &apos;ni okudum; tarafıma SMS yoluyla ticari elektronik ileti gönderilmesine onay veriyorum. (İsteğe bağlı)
        </span>
      </label>
      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-crimson-600 px-5 text-base font-extrabold text-white hover:bg-crimson-700"
      >
        Hemen Hızlı Teklif Alın!
      </button>
      <p className="text-xs leading-relaxed text-ink-muted">
        Düğmeye bastığınızda form bilgileriniz, sizinle iletişime geçilebilmesi için kaydedilir ve WhatsApp bağlantısına aktarılır. Ayrıntı:{" "}
        <Link href="/kvkk/" className="font-bold text-crimson-700 underline">
          KVKK Aydınlatma Metni
        </Link>
        . Öğrenci 18 yaşından küçükse formu veli doldurmalıdır.
      </p>
    </form>
  );
}

export function QuoteRequestSection({ id = "teklif" }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-20 border-b border-cobalt-900/10 bg-white py-8 sm:py-12">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-5">
          <SectionHeading>
            Hemen Hızlı Teklif Alın!
          </SectionHeading>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Gelecek hayallerini gerçeğe dönüştürmek için ilk adımı bugün atın. Aşağıdaki formu doldurarak bize iletin; size en uygun planlamayı hazırlayıp en kısa sürede dönüş yapalım.
          </p>
          <p className="mt-4 text-sm font-bold leading-relaxed text-cobalt-800">
            Yüz Yüze ve Online Ders İletişim Hattı: <a href={siteConfig.contact.phoneHref} className="js-telefon inline-block whitespace-nowrap py-1 underline underline-offset-2">{siteConfig.contact.phoneDisplay}</a>
          </p>
          <p className="mt-1 text-sm font-bold leading-relaxed text-cobalt-800">
            Detaylı Bilgi ve Randevu İçin: <a href={siteConfig.contact.phoneHref} className="js-telefon inline-block whitespace-nowrap py-1 underline underline-offset-2">{siteConfig.contact.phoneDisplay}</a>
          </p>
        </div>
        <div className="rounded-3xl border border-cobalt-900/10 bg-paper p-4 sm:p-7 lg:col-span-7">
          <QuickQuoteForm />
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  error,
  required = true,
  group = false,
  children,
}: {
  name: FieldKey;
  label: string;
  error?: string;
  required?: boolean;
  /** Radyo grubu: dış label, içteki ilk radyoyu seçtiği için kullanılmaz. */
  group?: boolean;
  children: React.ReactNode;
}) {
  const Wrapper = group ? "div" : "label";
  return (
    <Wrapper
      data-field={name}
      className={`block text-sm font-bold text-ink ${error ? "[&_input]:border-crimson-600 [&_label]:border-crimson-600" : ""}`}
      {...(group ? { role: "radiogroup", "aria-label": label, "aria-required": true } : {})}
    >
      {label}
      {required ? <span className="text-crimson-700" aria-hidden="true"> *</span> : null}
      {children}
      {error ? (
        <span role="alert" className="mt-2 flex items-center gap-2 rounded-lg border border-crimson-600 bg-crimson-50 px-3 py-2 text-[15px] font-bold text-crimson-700">
          <CircleAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
          {error}
        </span>
      ) : null}
    </Wrapper>
  );
}
