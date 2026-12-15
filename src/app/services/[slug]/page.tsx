import { SERVICE_DETAILS } from "@/constants/service-details";
import { notFound, redirect } from "next/navigation";
import { ServiceHero } from "@/components/sections/ServiceHero";
import {
  ServiceAbout,
  SolutionsGrid,
  TechStackCards,
  ProcessTimeline,
} from "@/components/sections/ServiceSections";
import {
  DetailedFAQ,
  FinalCTASection,
  CaseStudyHighlight,
  ServiceDeliverables,
} from "@/components/sections/ServiceUtility";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Metadata } from "next";

const LEGACY_SLUG_REDIRECTS = new Map<string, string>([
  ["digital-transformation", "/services/cloud-infrastructure"],
  ["modernization-migration", "/services/cloud-infrastructure"],
  ["data-analytics", "/services/cloud-infrastructure"],
]);

const SERVICE_DETAILS_MAP = new Map<string, (typeof SERVICE_DETAILS)[keyof typeof SERVICE_DETAILS]>(
  Object.entries(SERVICE_DETAILS)
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (LEGACY_SLUG_REDIRECTS.has(slug)) {
    return { title: "Cloud, Data & Modernization | FAYVION AI" };
  }

  const service = SERVICE_DETAILS_MAP.get(slug);

  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | FAYVION AI`,
    description: service.shortDescription,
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

  return (
    <main className="bg-obsidian relative min-h-screen overflow-hidden">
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
