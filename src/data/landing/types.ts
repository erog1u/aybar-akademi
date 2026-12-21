export interface LandingPage {
  slug: string;
  /** Sayfa başlığı; sonuna " | AYBARİst AKADEMİ" eklenir. */
  title: string;
  description: string;
  h1: string;
  lead: string;
  image: { src: string; alt: string };
  /** Kimler için uygun? Bu ve aşağıdaki isteğe bağlı bölümler yoksa sayfada görünmez (müşteri metni birebir yayınlanan sayfalar). */
  audience?: string[];
  /** Konuya özel bölümler: kapsam, seviyeler, sınav yapısı... */
  sections: { heading: string; paragraphs?: string[]; items?: { title: string; text: string }[]; closing?: string }[];
  /** Süreç nasıl işler? */
  process?: { title: string; text: string }[];
  /** Örnek hafta planı; kesin ders sayısı vaat edilmez. */
  week?: { when: string; what: string }[];
  /** Öğretmen kadrosu (tek paragraf). */
  teachers?: string;
  faq?: { q: string; a: string }[];
  /** Birbirini çağrıştıran sayfanın slug'ı; fotoğraflı kart olarak gösterilir. */
  pair?: string;
  /** Teklif formunun hemen üstünde duran zorunlu bilgilendirme. */
  notice?: string;
  /** İlgili sayfaların slug listesi. */
  related: string[];
}
