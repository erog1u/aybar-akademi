import type { Metadata } from "next";
import LandingPageView from "@/components/landing/LandingPageView";
import { SITE_URL } from "@/config/site";
import { landingPages } from "@/data/landing";

export const dynamicParams = false;
export const generateStaticParams = () => landingPages.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return landingPages.find((p) => p.slug === slug)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, title, description, image } = await find(params);
  return {
    title,
    description,
    alternates: { canonical: `/${slug}/` },
    openGraph: { title: `${title} | AYBARİst AKADEMİ`, description, url: `${SITE_URL}/${slug}/`, images: [image.src] },
  };
}

export default async function Page({ params }: Props) {
  return <LandingPageView page={await find(params)} />;
}
