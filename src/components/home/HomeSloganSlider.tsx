"use client";

import React, { useEffect, useState } from "react";
import { assetPath } from "@/config/site";
import BrandText from "@/components/brand/BrandText";
import { homeContent } from "@/data/content";

type Slide = { src: string; alt: string; slogan?: string; poster?: { lead?: string; highlight: string; rest: string; detail: string } };

// Bahadır Bey'in iki duyurusu (21.12.2026): 9 Ocak 2027 gecesine (İstanbul) kadar alanda yalnız bunlar döner, sonra eski fotoğraflar ve boyut geri gelir.
// shortcut: 10 Ocak'tan sonra bu liste ve `poster` dalları silinebilir; silinene dek ilk boyamada bir an görünebilir.
const POSTERS_END = Date.parse("2027-01-10T00:00:00+03:00");
const POSTER_COMMON = {
  lead: "AYBARİst AKADEMİ olarak;",
  highlight: "Maarif Modeli'ne ve açık uçlu yeni ortak yazılı sınav sistemine",
  rest: "tamamen hakim uzman öğretmenlerimizle yanınızdayız.",
};
const POSTERS: Slide[] = [
  {
    src: "/images/ortak-yazili-4-15-ocak.jpg",
    alt: "Maarif Modeli ortak yazılılara birebir tam hazırlık! Tüm ortaokullar ve liseler için, 4-15 Ocak 2027. 5, 6, 7 ve 9, 10, 11. sınıflar, tüm dersler, birebir eğitim.",
    poster: {
      highlight: "4-15 Ocak 2027",
      rest: "Maarif Modeli ortak yazılı sınavlarında başarı tesadüf değil! 5, 6, 7 ve 9, 10, 11. sınıf tüm derslerde, AYBARİst AKADEMİ bünyesindeki deneyimli öğretmenlerimizle birebir özel ders imkânı sunuyoruz.",
      detail: "Eksiklerinizi hızla tamamlayın, yeni yıla yüksek notlarla girin!",
    },
  },
  {
    src: "/images/ortak-yazili-7-turkce.jpg",
    alt: "7. Sınıf Ülke Geneli Türkçe Ortak Yazılı Sınavına Hazır mısınız? Sınav Tarihi: 5 Ocak 2027, Salı. Bire Bir Özel Ders ve Sınav Hazırlığı.",
    poster: { ...POSTER_COMMON, detail: "Öğrencimize özel planlanan birebir Türkçe dersleriyle eksikleri hızla kapatın, sınav günü sürprizlerle karşılaşmayın." },
  },
  {
    src: "/images/ortak-yazili-9-matematik.jpg",
    alt: "9. Sınıf Ülke Geneli Matematik Ortak Yazılı Sınavına Hazır mısınız? Sınav Tarihi: 6 Ocak 2027, Çarşamba. Bire Bir Özel Ders ve Sınav Hazırlığı.",
    poster: { ...POSTER_COMMON, detail: "Öğrencimize özel planlanan birebir matematik dersleriyle eksikleri hızla kapatın, sınav günü sürprizlerle karşılaşmayın." },
  },
];
const PHOTOS: Slide[] = homeContent.slides;

export default function HomeSloganSlider() {
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [posters, setPosters] = useState(true);
  const slides = posters ? POSTERS : PHOTOS;

  useEffect(() => {
    if (Date.now() >= POSTERS_END) setPosters(false);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const count = slides.length;
  const isPoster = !!slides[index].poster;
  useEffect(() => {
    // Duyuruların yazısı uzun olduğu için ekranda daha uzun kalır.
    const timer = window.setTimeout(() => setIndex((index + 1) % count), isPoster ? 9000 : 5000);
    return () => window.clearTimeout(timer);
  }, [index, count, isPoster]);

  return (
    <div className="relative z-10 overflow-hidden rounded-2xl bg-cobalt-950 shadow-studio">
      <div
        className={`flex ${reduceMotion ? "" : "transition-transform duration-700 ease-out"}`}
        style={{
          width: `${count * 100}%`,
          transform: `translateX(-${(index * 100) / count}%)`,
        }}
      >
        {slides.map((slide, slideIndex) => (
          <div
            key={slide.src + slideIndex}
            className="flex shrink-0 flex-col"
            style={{ width: `${100 / count}%` }}
            aria-hidden={slideIndex !== index}
            inert={slideIndex !== index}
          >
            <div className={`relative ${posters ? "aspect-[8/7]" : "aspect-[16/10] sm:aspect-[4/3]"}`}>
              <img
                src={assetPath(slide.src)}
                alt={slide.alt}
                width={1200}
                height={900}
                decoding="async"
                fetchPriority={slideIndex === 0 ? "high" : undefined}
                loading={slideIndex === 0 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className={`absolute top-3 flex gap-1.5 ${posters ? "right-3 rounded-full bg-cobalt-950/40 p-1.5" : "left-3"}`} aria-hidden="true">
                {slides.map((_, dot) => (
                  <span
                    key={dot}
                    className={`h-1.5 rounded-full ${dot === index ? "w-5 bg-white" : "w-1.5 bg-white/50"}`}
                  />
                ))}
              </div>
            </div>
            {slide.poster ? (
              <div className="brand-on-dark flex flex-1 flex-col items-center justify-center gap-3 px-4 py-5 text-center text-[15px] leading-relaxed text-white sm:px-8 sm:text-lg sm:leading-relaxed">
                <p>
                  {slide.poster.lead && <><strong className="font-extrabold"><BrandText>{slide.poster.lead}</BrandText></strong>{" "}</>}
                  <strong className="font-extrabold text-amber-400">{slide.poster.highlight}</strong> <BrandText>{slide.poster.rest}</BrandText>
                </p>
                <p>{slide.poster.detail}</p>
                <a
                  href="#teklif"
                  className="mt-1 inline-flex min-h-12 items-center justify-center rounded-xl bg-crimson-600 px-6 font-extrabold text-white hover:bg-crimson-700"
                >
                  Detaylı Bilgi ve Randevu Alın
                </a>
              </div>
            ) : (
              <p className="px-4 py-3 pr-16 text-balance text-sm font-extrabold leading-snug tracking-tight text-white sm:pr-4 sm:text-base">
                <span className="brand-on-dark"><BrandText>{slide.slogan ?? ""}</BrandText></span>
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
