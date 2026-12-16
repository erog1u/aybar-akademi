import React from "react";
import Link from "next/link";
import BrandText from "@/components/brand/BrandText";
import { plainAnswer } from "@/data/sss";

type Item = { q: string; a: string };

/** [metin](/adres/) işaretlerini bağlantıya çevirir, marka adını boyar. */
function Answer({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    parts.push(<BrandText key={`t${last}`}>{text.slice(last, m.index)}</BrandText>);
    parts.push(
      <Link key={`l${m.index}`} href={m[2]} className="font-semibold text-cobalt-700 underline underline-offset-2 hover:text-cobalt-900">
        {m[1]}
      </Link>
    );
    last = m.index! + m[0].length;
  }
  parts.push(<BrandText key="end">{text.slice(last)}</BrandText>);
  return <>{parts}</>;
}

/** Açılır soru listesi + FAQPage yapılandırılmış verisi. */
export default function FaqList({ items }: { items: Item[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: plainAnswer(i.a) },
    })),
  };
  return (
    <div className="space-y-3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {items.map((item, i) => (
        <details
          key={i}
          className="group rounded-2xl border border-cobalt-900/10 bg-white shadow-sm open:border-cobalt-700/30 open:shadow-md"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3.5 text-left text-base font-bold leading-snug text-cobalt-950 hover:bg-cobalt-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-700 sm:px-5 sm:text-[17px] [&::-webkit-details-marker]:hidden">
            <span><BrandText>{item.q}</BrandText></span>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cobalt-50 text-lg font-bold text-cobalt-700 transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="px-4 pb-5 text-[15px] leading-relaxed text-ink-muted sm:px-5 sm:text-base">
            <Answer text={item.a} />
          </div>
        </details>
      ))}
    </div>
  );
}
