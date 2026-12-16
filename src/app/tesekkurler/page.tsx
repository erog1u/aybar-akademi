import type { Metadata } from "next";
import ThankYou from "@/components/forms/ThankYou";

export const metadata: Metadata = {
  title: "Teşekkürler",
  description: "Teklif talebiniz alındı.",
  alternates: { canonical: "/tesekkurler/" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <ThankYou />;
}
