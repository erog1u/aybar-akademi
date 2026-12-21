export interface ProgramItem {
  title: string;
  leaderNote?: string;
  description?: string;
  subjects: string[];
  /** Derslerin altındaki ek metin; her satır ayrı paragraf */
  extraNote?: string;
  featured?: boolean;
}

export interface ProgramCategory {
  id: string;
  code: string;
  shortTitle: string;
  title: string;
  tagline?: string;
  summary?: string;
  items: ProgramItem[];
}

// Metinler ve görseller site-content.json'dadır; /yonetim panelinden düzenlenir.
import data from "./site-content.json";

export interface SiteImage {
  src: string;
  alt: string;
}

export const homeContent = data.home;
export const siteImages: Record<keyof typeof data.images, SiteImage> = data.images;
export const founderMessage = data.founderMessage;
export const aboutContent = data.aboutContent;
export const programsIntro = data.programsIntro;
// YDT ve YDS kendi bölümünün yanında Sınav Hazırlık ve Dünya Dilleri'nde de görünür (müşteri isteği, 18.12.2026).
const rawCategories: ProgramCategory[] = data.programCategories;
const nationalExams = rawCategories.find((c) => c.id === "ulusal-dil-sinavlari")?.items ?? [];
export const programCategories: ProgramCategory[] = rawCategories.map((c) =>
  c.id === "sinav-hazirlik" || c.id === "dunya-dilleri" ? { ...c, items: [...c.items, ...nationalExams] } : c
);
export const educationModelContent = data.educationModelContent;
export const whyDifferentContent = data.whyDifferentContent;
