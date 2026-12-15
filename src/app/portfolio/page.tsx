import { getPortfolioProjects } from "@/app/actions/portfolio";
import { PortfolioShowcaseClient } from "@/components/portfolio/PortfolioShowcaseClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/constants/site";

export const revalidate = 60;

export const metadata = {
  title: "Portfolio & Domain Showcase",
  description:
    "Explore FAYVION AI domain builds across JobPilot, Omnicast AI, EstateIQ, Musica, RestroFlow Restaurant POS, CommerceCore E-Commerce, and Enterprise RPA.",
  keywords: [
    "FAYVION AI portfolio",
    "JobPilot",
    "Omnicast AI",
    "EstateIQ",
    "Musica",
    "Musiqa",
    "RestroFlow",
    "CommerceCore",
    "RPA solution provider",
    "AI automation",
  ],
  alternates: {
    canonical: "/portfolio",
  },
};

export default async function PortfolioPage() {
  const { data: projects = [] } = await getPortfolioProjects();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "FAYVION AI Portfolio & Domain Showcase",
    "url": `${SITE_CONFIG.url}/portfolio`,
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": projects.map((p, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": p.title,
        "url": `${SITE_CONFIG.url}/portfolio/${p.slug}`,
      })),
    },
  };

  return (
    <>
      <JsonLd data={collectionSchema} />
      <PortfolioShowcaseClient projects={projects} />
    </>
  );
}
