import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { sartlarDoc } from "@/data/legal-ek";

export const metadata: Metadata = {
  title: "Hizmet Şartları",
  description: "AYBARİst AKADEMİ internet sitesinin kullanım şartları.",
  alternates: { canonical: "/hizmet-sartlari/" },
};

export default function Page() {
  return <LegalPage doc={sartlarDoc} label="Hizmet Şartları" href="/hizmet-sartlari/" />;
}
