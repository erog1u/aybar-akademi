// Eğitim programları menüsü: üst menü, alt bilgi, site haritası ve açılış sayfaları buradan beslenir.
export interface MenuGroup {
  label: string;
  /** Grubun başlık sayfası */
  slug: string;
  items: { label: string; slug: string }[];
}

export const programMenu: MenuGroup[] = [
  {
    label: "Sınav Hazırlık",
    slug: "sinav-hazirlik",
    items: [
      { label: "YKS (TYT - AYT)", slug: "yks-tyt-ayt-ozel-ders" },
      { label: "LGS", slug: "lgs-ozel-ders" },
      { label: "KPSS", slug: "kpss-ozel-ders" },
      { label: "MEB-AGS", slug: "meb-ags-ozel-ders" },
      { label: "ALES", slug: "ales-ozel-ders" },
      { label: "YDT", slug: "ydt-ozel-ders" },
      { label: "YDS", slug: "yds-ozel-ders" },
    ],
  },
  {
    label: "Dünya Dilleri",
    slug: "dunya-dilleri",
    items: [
      { label: "İngilizce", slug: "ingilizce-ozel-ders" },
      { label: "Cambridge İngilizce", slug: "cambridge-ingilizce-kursu" },
      { label: "IELTS ve TOEFL", slug: "ielts-toefl-hazirlik" },
      { label: "Almanca", slug: "almanca-ozel-ders" },
      { label: "Fransızca", slug: "fransizca-ozel-ders" },
      { label: "Rusça", slug: "rusca-ozel-ders" },
      { label: "İtalyanca", slug: "italyanca-ozel-ders" },
      { label: "İspanyolca", slug: "ispanyolca-ozel-ders" },
      { label: "Arapça", slug: "arapca-ozel-ders" },
      { label: "Çince", slug: "cince-ozel-ders" },
      { label: "YDT", slug: "ydt-ozel-ders" },
      { label: "YDS", slug: "yds-ozel-ders" },
    ],
  },
  {
    label: "Koçluk",
    slug: "kocluk",
    items: [
      { label: "Öğrenci Koçluğu", slug: "ogrenci-koclugu" },
      { label: "Eğitim Danışmanlığı", slug: "egitim-danismanligi" },
      { label: "Bireyselleştirilmiş Öğrenmeye Dayalı Akademik Programlar", slug: "bireysellestirilmis-akademik-programlar" },
      { label: "Aile Danışmanlığı", slug: "aile-danismanligi" },
    ],
  },
  {
    label: "İstanbul'da Yüz Yüze",
    slug: "istanbul-ozel-ders",
    items: [
      { label: "İstanbul ALES", slug: "istanbul-ales-ozel-ders" },
      { label: "İstanbul KPSS", slug: "istanbul-kpss-ozel-ders" },
      { label: "İstanbul Sanat Dersleri", slug: "istanbul-sanat-dersleri-ozel-ders" },
      { label: "İstanbul Spor Dersleri", slug: "istanbul-spor-dersleri-ozel-ders" },
      { label: "Bakırköy", slug: "bakirkoy-ozel-ders" },
      { label: "Beşiktaş", slug: "besiktas-ozel-ders" },
      { label: "Kadıköy", slug: "kadikoy-ozel-ders" },
    ],
  },
  {
    label: "Sanat ve Spor",
    slug: "sanat-ve-spor",
    items: [
      { label: "Online Sanat Dersleri", slug: "sanat-dersleri-ozel-ders" },
      { label: "Online Spor Dersleri", slug: "spor-dersleri-ozel-ders" },
      { label: "AYBARİst AKADEMİ", slug: "aybarist-akademi" },
    ],
  },
];

// YDT ve YDS iki grupta da yer alır; adres listesi tekildir.
export const landingSlugs = [...new Set(programMenu.flatMap((g) => [g.slug, ...g.items.map((i) => i.slug)]))];
export const landingLabel = (slug: string) => {
  for (const g of programMenu) {
    if (g.slug === slug) return g.label;
    const item = g.items.find((i) => i.slug === slug);
    if (item) return item.label;
  }
  throw new Error(`Menüde olmayan sayfa: ${slug}`);
};

// Programlar sayfasındaki başlığı kendi sayfasına bağlar; sıra önemli (MEB-AGS, KPSS'den önce).
const TITLE_SLUGS: [RegExp, string][] = [
  [/YKS/, "yks-tyt-ayt-ozel-ders"],
  [/LGS/, "lgs-ozel-ders"],
  [/AGS/, "meb-ags-ozel-ders"],
  [/KPSS/, "kpss-ozel-ders"],
  [/ALES/, "ales-ozel-ders"],
  [/^YDT/, "ydt-ozel-ders"],
  [/^YDS/, "yds-ozel-ders"],
  [/^İngilizce K/, "ingilizce-ozel-ders"],
  [/^Almanca K/, "almanca-ozel-ders"],
  [/^Fransızca K/, "fransizca-ozel-ders"],
  [/^Rusça K/, "rusca-ozel-ders"],
  [/^İtalyanca K/, "italyanca-ozel-ders"],
  [/^İspanyolca K/, "ispanyolca-ozel-ders"],
  [/^Arapça K/, "arapca-ozel-ders"],
  [/^Çince K/, "cince-ozel-ders"],
  [/^Spor/, "spor-dersleri-ozel-ders"],
  [/^Sanat/, "sanat-dersleri-ozel-ders"],
];
export const programHref = (title: string) => {
  const hit = TITLE_SLUGS.find(([re]) => re.test(title));
  return hit ? `/${hit[1]}/` : null;
};
