"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { getQuoteSave, getQuoteUrl } from "@/lib/lastQuote";

export default function ThankYou() {
  const [quoteUrl, setQuoteUrl] = useState("");
  const [saved, setSaved] = useState(true);
  useEffect(() => {
    setQuoteUrl(getQuoteUrl());
    getQuoteSave().then(setSaved);
  }, []);

  return (
    <div className="bg-paper text-ink">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
        <CircleCheck className="h-14 w-14 text-cobalt-700" aria-hidden="true" />
        <h1 aria-live="polite" className="mt-5 text-2xl font-extrabold text-cobalt-950 sm:text-4xl">
          {saved ? "Teşekkürler, talebiniz alındı" : "Son adım: WhatsApp mesajını gönderin"}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          {saved
            ? "Bilgilerinizi inceleyip size telefonla ya da WhatsApp üzerinden dönüş yapacağız. Talebiniz ayrı bir sekmede WhatsApp mesajı olarak da hazırlandı; açılmadıysa aşağıdaki düğmeyi kullanabilirsiniz."
            : "Form kaydı tamamlanamadı. Talebinizin bize ulaşması için hazırlanan WhatsApp mesajını gönderin ya da bizi arayın."}
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href={quoteUrl || getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="js-whatsapp inline-flex min-h-12 items-center justify-center rounded-xl bg-crimson-600 px-6 font-extrabold text-white hover:bg-crimson-700"
          >
            WhatsApp Mesajını Aç
          </a>
          <a
            href={siteConfig.contact.phoneHref}
            className="js-telefon inline-flex min-h-12 items-center justify-center rounded-xl border border-cobalt-900/20 bg-white px-6 font-extrabold text-cobalt-950 hover:bg-cobalt-50"
          >
            Ara: {siteConfig.contact.phoneDisplay}
          </a>
        </div>
        <Link href="/egitim-programlarimiz/" className="mt-8 inline-flex min-h-11 items-center font-bold text-cobalt-700 underline underline-offset-4">
          Eğitim programlarına dön
        </Link>
      </div>
    </div>
  );
}
