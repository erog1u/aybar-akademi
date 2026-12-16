import type { Metadata } from "next";
import React from "react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FaqList from "@/components/faq/FaqList";
import BrandText from "@/components/brand/BrandText";
import { PhotoFrame } from "@/components/motion/Primitives";
import { assetPath, getWhatsAppUrl, siteConfig, SITE_URL } from "@/config/site";
import { sssItems, sssSlogan } from "@/data/sss";

const TITLE = "Sık Sorulan Sorular";
const DESC =
  "AYBARİst AKADEMİ hakkında sık sorulan sorular: birebir özel ders, online ve yüz yüze dersler, öğretmenler, sınav hazırlık, yabancı dil, ders süresi ve kayıt.";

export const metadata: Metadata = {
  title: "SSS (Sık Sorulan Sorular)",
  description: DESC,
  alternates: { canonical: "/sss/" },
  openGraph: { title: `${TITLE} | AYBARİst AKADEMİ`, description: DESC, url: `${SITE_URL}/sss/` },
};

const IMAGES = [
  { src: "/images/sss-universite-ogrencileri.jpg", alt: "Ellerinde AYBARİst AKADEMİ defteri tutan iki üniversite öğrencisi" },
  { src: "/images/sss-ortaokul-ogrencileri.jpg", alt: "Bahçede AYBARİst AKADEMİ defterleriyle gülümseyen iki öğrenci" },
];

export default function SssPage() {
  return (
    <div className="bg-paper text-ink">
      <Breadcrumbs items={[{ label: "SSS", href: "/sss" }]} />

      <header className="border-b border-cobalt-900/10 bg-white">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-10 pt-8 text-center sm:px-6 sm:pb-14 sm:pt-12">
          <img
            src={siteConfig.logos.emblem}
            alt="AYBARİst AKADEMİ logosu"
            width={768}
            height={768}
            fetchPriority="high"
            className="h-auto w-36 sm:w-44"
          />
          <p className="mt-6 max-w-3xl text-balance text-xl font-bold leading-snug text-cobalt-950 sm:text-2xl lg:text-[28px]">
            <BrandText>{sssSlogan.before}</BrandText>
            <strong className="font-extrabold text-crimson-600">{sssSlogan.emphasis}</strong>
            {sssSlogan.after}
          </p>
          <h1 className="mt-8 text-sm font-extrabold uppercase tracking-[0.14em] text-cobalt-700 sm:text-base">
            <BrandText>AYBARİst AKADEMİ</BrandText> SSS (Sık Sorulan Sorular)
          </h1>
        </div>
      </header>

      <section className="py-10 sm:py-14">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12 lg:px-10">
          <div className="lg:hidden">
            <PhotoFrame src={assetPath(IMAGES[0].src)} alt={IMAGES[0].alt} aspectClass="aspect-[16/9]" />
          </div>

          <FaqList items={sssItems} />

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-5">
              {IMAGES.map((img) => (
                <PhotoFrame key={img.src} src={assetPath(img.src)} alt={img.alt} aspectClass="aspect-[4/3]" />
              ))}
            </div>
          </aside>

          <div className="lg:hidden">
            <PhotoFrame src={assetPath(IMAGES[1].src)} alt={IMAGES[1].alt} aspectClass="aspect-[16/9]" />
          </div>
        </div>
      </section>

      <section className="border-t border-cobalt-900/10 bg-white py-10 sm:py-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
          <h2 className="text-xl font-extrabold text-cobalt-950 sm:text-2xl">Sorunuzun cevabını bulamadınız mı?</h2>
          <p className="mt-2 text-ink-muted">Bizi arayın ya da WhatsApp üzerinden yazın.</p>
          <div className="mt-5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="js-whatsapp inline-flex min-h-12 items-center justify-center rounded-xl bg-crimson-600 px-6 font-extrabold text-white hover:bg-crimson-700"
            >
              WhatsApp ile Yazın
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              className="js-telefon inline-flex min-h-12 items-center justify-center rounded-xl border border-cobalt-900/20 bg-white px-6 font-extrabold text-cobalt-950 hover:bg-cobalt-50"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
