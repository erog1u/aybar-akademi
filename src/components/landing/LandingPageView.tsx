import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero, { SectionHeading } from "@/components/layout/PageHero";
import BrandText from "@/components/brand/BrandText";
import FaqList from "@/components/faq/FaqList";
import { QuoteRequestSection } from "@/components/forms/QuickQuoteForm";
import { PhotoFrame } from "@/components/motion/Primitives";
import { assetPath, getWhatsAppUrl, siteConfig } from "@/config/site";
import { landingLabel, programMenu } from "@/data/menu";
import { landingPages } from "@/data/landing";
import type { LandingPage } from "@/data/landing/types";

const WRAP = "mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-10";

function PageLinks({ slugs }: { slugs: string[] }) {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {slugs.map((slug) => (
        <li key={slug}>
          <Link
            href={`/${slug}/`}
            className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-cobalt-900/15 bg-white px-4 py-3 font-bold text-cobalt-950 transition-colors hover:border-cobalt-700 hover:bg-cobalt-50"
          >
            <span><BrandText>{landingLabel(slug)}</BrandText></span>
            <ArrowRight className="h-4 w-4 shrink-0 text-crimson-600" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function LandingPageView({ page }: { page: LandingPage }) {
  const group = programMenu.find((g) => g.slug === page.slug || g.items.some((i) => i.slug === page.slug))!;
  const isGroup = group.slug === page.slug;
  const pair = landingPages.find((p) => p.slug === page.pair);
  const crumbs = [
    { label: "Eğitim Programlarımız", href: "/egitim-programlarimiz" },
    ...(isGroup ? [] : [{ label: group.label, href: `/${group.slug}` }]),
    { label: landingLabel(page.slug), href: `/${page.slug}` },
  ];

  return (
    <div className="bg-paper text-ink">
      <Breadcrumbs items={crumbs} />
      <PageHero
        title={page.h1}
        subtitle={page.lead}
        media={<PhotoFrame src={assetPath(page.image.src)} alt={page.image.alt} priority aspectClass="aspect-[16/10]" />}
        actions={
          <>
            <a
              href={siteConfig.contact.phoneHref}
              className="js-telefon inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 font-extrabold text-cobalt-950 hover:bg-cobalt-50"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Ara: {siteConfig.contact.phoneDisplay}
            </a>
            <a
              href={getWhatsAppUrl(`Merhaba, "${landingLabel(page.slug)}" hakkında bilgi almak istiyorum.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="js-whatsapp inline-flex min-h-12 items-center justify-center rounded-xl bg-crimson-600 px-6 font-extrabold text-white hover:bg-crimson-700"
            >
              WhatsApp ile Yazın
            </a>
          </>
        }
      />

      {isGroup ? (
        <section className="border-b border-cobalt-900/10 bg-white py-10 sm:py-14">
          <div className={WRAP}>
            <SectionHeading>{`${group.label} sayfaları`}</SectionHeading>
            <PageLinks slugs={group.items.map((i) => i.slug)} />
          </div>
        </section>
      ) : null}

      <section className="py-10 sm:py-14">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
          <div className={`space-y-10 ${page.audience ? "lg:col-span-7" : "lg:col-span-12"}`}>
            {page.sections.map((s) => (
              <div key={s.heading}>
                <SectionHeading>{s.heading}</SectionHeading>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg"><BrandText>{p}</BrandText></p>
                ))}
                {s.items ? (
                  <dl className="mt-5 divide-y divide-cobalt-900/10 border-y border-cobalt-900/10">
                    {s.items.map((i) => (
                      <div key={i.title} className="py-4 sm:grid sm:grid-cols-[210px_1fr] sm:gap-6">
                        <dt className="font-extrabold text-cobalt-950"><BrandText>{i.title}</BrandText></dt>
                        <dd className="mt-1 leading-relaxed text-ink-muted sm:mt-0"><BrandText>{i.text}</BrandText></dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {s.closing ? <p className="mt-6 text-base font-bold leading-relaxed text-cobalt-950 sm:text-lg">{s.closing}</p> : null}
              </div>
            ))}
          </div>

          {page.audience ? <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-cobalt-900/10 bg-white p-5 sm:p-7">
              <h2 className="text-xl font-extrabold text-cobalt-950">Kimler için uygun?</h2>
              <ul className="mt-4 space-y-3">
                {page.audience.map((a) => (
                  <li key={a} className="flex gap-3 leading-relaxed text-ink-muted">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-crimson-600" aria-hidden="true" />
                    <span><BrandText>{a}</BrandText></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-cobalt-900/10 bg-white p-5 sm:p-7">
              <h2 className="text-xl font-extrabold text-cobalt-950">Öğretmen kadrosu</h2>
              <p className="mt-3 leading-relaxed text-ink-muted"><BrandText>{page.teachers}</BrandText></p>
            </div>
          </div> : null}
        </div>
      </section>

      {page.process && page.week ? <section className="border-y border-cobalt-900/10 bg-white py-10 sm:py-14">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-2 lg:gap-14`}>
          <div>
            <SectionHeading>Süreç nasıl işler?</SectionHeading>
            <ol className="mt-6 space-y-5">
              {page.process.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cobalt-700 font-extrabold text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-extrabold text-cobalt-950"><BrandText>{p.title}</BrandText></h3>
                    <p className="mt-1 leading-relaxed text-ink-muted"><BrandText>{p.text}</BrandText></p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading>Örnek haftalık plan</SectionHeading>
            <dl className="mt-6 overflow-hidden rounded-2xl border border-cobalt-900/10">
              {page.week.map((w, i) => (
                <div key={i} className="grid grid-cols-[110px_1fr] gap-4 border-b border-cobalt-900/10 px-4 py-4 last:border-0 odd:bg-paper sm:grid-cols-[140px_1fr] sm:px-5">
                  <dt className="font-extrabold text-cobalt-800">{w.when}</dt>
                  <dd className="leading-relaxed text-ink-muted"><BrandText>{w.what}</BrandText></dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-ink-muted">Örnektir. Haftalık ders sayısı ve içerik öğrenciye göre görüşmede belirlenir.</p>
          </div>
        </div>
      </section> : null}

      {page.faq ? <section className="py-10 sm:py-14">
        <div className={WRAP}>
          <SectionHeading>Sık sorulan sorular</SectionHeading>
          <div className="mt-6"><FaqList items={page.faq} /></div>
        </div>
      </section> : null}

      {pair ? (
        <div className={`${WRAP} pb-10 sm:pb-14`}>
          <Link
            href={`/${pair.slug}/`}
            className="group grid overflow-hidden rounded-2xl border border-cobalt-900/15 bg-white transition-colors hover:border-cobalt-700 sm:grid-cols-[2fr_3fr]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath(pair.image.src)} alt={pair.image.alt} loading="lazy" className="aspect-[16/10] h-full w-full object-cover" />
            <span className="flex flex-col justify-center p-5 sm:p-8">
              <span className="text-xl font-extrabold text-cobalt-950 sm:text-2xl">{landingLabel(pair.slug)}</span>
              <span className="mt-3 leading-relaxed text-ink-muted"><BrandText>{pair.lead}</BrandText></span>
              <span className="mt-4 inline-flex items-center gap-2 font-bold text-cobalt-700">
                Sayfaya git <ArrowRight className="h-4 w-4 text-crimson-600" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </div>
      ) : null}

      {page.notice ? (
        <div className={`${WRAP} pb-6`}>
          <p role="note" className="text-[11px] leading-snug text-ink-muted">
            <BrandText>{page.notice}</BrandText>
          </p>
        </div>
      ) : null}

      <QuoteRequestSection />

      <section className="py-10 sm:py-14">
        <div className={WRAP}>
          <SectionHeading>İlgili sayfalar</SectionHeading>
          <PageLinks slugs={page.related} />
        </div>
      </section>
    </div>
  );
}
