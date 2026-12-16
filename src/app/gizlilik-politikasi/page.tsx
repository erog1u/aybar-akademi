import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { gizlilikDoc } from "@/data/legal-ek";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "AYBARİst AKADEMİ internet sitesinde hangi bilgilerin toplandığı, nasıl kullanıldığı ve saklandığı.",
  alternates: { canonical: "/gizlilik-politikasi/" },
};

export default function Page() {
  return <LegalPage doc={gizlilikDoc} label="Gizlilik Politikası" href="/gizlilik-politikasi/" />;
}
