import { SERVICE_DETAILS } from "@/constants/service-details";
import { SITE_CONFIG } from "@/constants/site";
import { notFound, redirect } from "next/navigation";
import { ServiceHero } from "@/components/sections/ServiceHero";
import {
  ServiceAbout,
  SolutionsGrid,
  TechStackCards,
  ProcessTimeline,
} from "@/components/sections/ServiceSections";
import {
  CaseStudyHighlight,
  DetailedFAQ,
  ServiceDeliverables,
  FinalCTASection,
} from "@/components/sections/ServiceUtility";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { JsonLd } from "@/components/seo/JsonLd";
import { Metadata } from "next";

const LEGACY_SLUG_REDIRECTS = new Map<string, string>([
  ["digital-transformation", "/services/cloud-infrastructure"],
  ["modernization-migration", "/services/cloud-infrastructure"],
  ["data-analytics", "/services/cloud-infrastructure"],
]);

const SERVICE_DETAILS_MAP = new Map<
  string,
  (typeof SERVICE_DETAILS)[keyof typeof SERVICE_DETAILS]
>(Object.entries(SERVICE_DETAILS));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (LEGACY_SLUG_REDIRECTS.has(slug)) {
    return { title: "Cloud, Data & Modernization" };
  }

  const service = SERVICE_DETAILS_MAP.get(slug);

  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.shortDescription,
    keywords: [
      service.title,
      ...service.technologies,
      ...service.features,
      "FAYVION AI",
      "RPA solution provider",
      "AI automation",
      "India & Global software engineering",
    ],
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} | ${SITE_CONFIG.name}`,
      description: service.shortDescription,
      url: `${SITE_CONFIG.url}/services/${slug}`,
      images: [{ url: SITE_CONFIG.ogImage, width: 1280, height: 640, alt: service.title }],
      type: "website",
    },
  };
}

export default async function IndividualServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const legacyTarget = LEGACY_SLUG_REDIRECTS.get(slug);
  if (legacyTarget) {
    redirect(legacyTarget);
  }

  const service = SERVICE_DETAILS_MAP.get(slug);

  if (!service) {
    notFound();
  }

  const serviceUrl = `${SITE_CONFIG.url}/services/${slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "serviceType": service.title,
    "description": service.shortDescription,
    "url": serviceUrl,
    "areaServed": ["Worldwide", "India", "United States", "United Kingdom", "United Arab Emirates"],
    "provider": {
      "@type": "Organization",
      "name": SITE_CONFIG.name,
      "url": SITE_CONFIG.url,
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `${service.title} Capabilities`,
      "itemListElement": service.features.map((feat) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": feat,
        },
      })),
    },
  };

  const faqSchema =
    service.faq && service.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": service.faq.map((item) => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": item.answer,
            },
          })),
        }
      : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_CONFIG.url },
      { "@type": "ListItem", "position": 2, "name": "Services", "item": `${SITE_CONFIG.url}/#services` },
      { "@type": "ListItem", "position": 3, "name": service.title, "item": serviceUrl },
    ],
  };

  return (
    <main className="bg-obsidian relative min-h-screen overflow-hidden">
      <JsonLd data={serviceSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <JsonLd data={breadcrumbSchema} />
      <DottedSurface className="fixed inset-0 z-0 opacity-80 pointer-events-none" />
      <div className="relative z-10">
        <ServiceHero data={service.hero} />
        <ServiceAbout data={service.about} />
        <SolutionsGrid solutions={service.solutions} />
        <TechStackCards techStack={service.techStack} toolLogos={service.toolLogos} />
        <ProcessTimeline process={service.process} />
        <DetailedFAQ faq={service.faq} />
        {service.caseStudy && <CaseStudyHighlight caseStudy={service.caseStudy} />}
        <ServiceDeliverables />
        <FinalCTASection data={service.finalCTA} />
      </div>
    </main>
  );
}
