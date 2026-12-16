import { landingSlugs } from "@/data/menu";
import type { LandingPage } from "./types";
import { sinavPages } from "./sinav";
import { dilPages } from "./diller";
import { istanbulPages } from "./istanbul";

export const landingPages: LandingPage[] = [...sinavPages, ...dilPages, ...istanbulPages];

// Menü ile sayfalar birebir eşleşmeli; eksik ya da fazla sayfa derlemeyi durdurur.
const written = landingPages.map((p) => p.slug);
const diff = [...landingSlugs.filter((s) => !written.includes(s)), ...written.filter((s) => !landingSlugs.includes(s))];
if (diff.length || new Set(written).size !== written.length) throw new Error(`Menü ile açılış sayfaları uyuşmuyor: ${diff.join(", ") || "yinelenen adres"}`);
