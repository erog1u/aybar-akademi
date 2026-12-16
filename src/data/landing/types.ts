export interface LandingPage {
  slug: string;
  /** Sayfa başlığı; sonuna " | AYBARİst AKADEMİ" eklenir. */
  title: string;
  description: string;
  h1: string;
  lead: string;
  image: { src: string; alt: string };
  /** Kimler için uygun? */
  audience: string[];
  /** Konuya özel bölümler: kapsam, seviyeler, sınav yapısı... */
  sections: { heading: string; paragraphs?: string[]; items?: { title: string; text: string }[] }[];
  /** Süreç nasıl işler? */
  process: { title: string; text: string }[];
  /** Örnek hafta planı; kesin ders sayısı vaat edilmez. */
  week: { when: string; what: string }[];
  /** Öğretmen kadrosu (tek paragraf). */
  teachers: string;
  faq: { q: string; a: string }[];
  /** İlgili sayfaların slug listesi. */
  related: string[];
}
