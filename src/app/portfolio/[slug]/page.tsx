import { getPortfolioBySlug, getPortfolioProjects } from "@/app/actions/portfolio";
import { SITE_CONFIG } from "@/constants/site";
import { notFound } from "next/navigation";
import {
  CaseStudyHero,
  CaseStudyChallenge,
  CaseStudyProcess,
  ResultsDashboard,
  CaseStudyTestimonial,
  CaseStudyMediaSection,
  PortfolioCTA,
} from "@/components/portfolio/CaseStudyDeepDive";
import { ProjectNav } from "@/components/sections/CaseStudyComponents";
import { JsonLd } from "@/components/seo/JsonLd";
import { Metadata } from "next";

export const revalidate = 60;

const ALTERNATE_NAMES = new Map<string, string[]>([
  ["musica-offline-audio", ["Musica", "Musiqa", "Musica Offline Audio App"]],
  ["jobpilot-career-automation", ["JobPilot", "Job Pilot", "AI Job Application Tracker"]],
  ["omnicast-ai-media-engine", ["Omnicast AI", "Omnicast", "AI Audio Repurposing"]],
  ["estateiq-proptech-agent", ["EstateIQ", "Estate IQ", "Real Estate AI Lead Agent"]],
  ["restroflow-hospitality-pos", ["RestroFlow", "Restaurant QR Ordering & POS"]],
  ["commercecore-ecommerce-suite", ["CommerceCore", "E-Commerce & Inventory OS"]],
  ["enterprise-rpa-automation", ["Enterprise RPA Suite", "RPA Solution Provider", "Robocorp Automation"]],
]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data: project } = await getPortfolioBySlug(slug);

  if (!project) return { title: "Project Not Found" };

  const aliases = ALTERNATE_NAMES.get(slug) || [];

  return {
    title: project.title,
    description: project.description,
    keywords: [project.title, project.category, ...project.techStack, ...aliases, "FAYVION AI"],
    alternates: {
      canonical: `/portfolio/${slug}`,
    },
    openGraph: {
      title: `${project.title} | ${SITE_CONFIG.name}`,
      description: project.description,
      url: `${SITE_CONFIG.url}/portfolio/${slug}`,
      images: project.thumbnail ? [{ url: project.thumbnail }] : undefined,
      type: "article",
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ data: project }, { data: allProjects = [] }] = await Promise.all([
    getPortfolioBySlug(slug),
    getPortfolioProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const projectIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = projectIndex > 0 ? allProjects[projectIndex - 1] : null;
  const nextProject =
    projectIndex >= 0 && projectIndex < allProjects.length - 1
      ? allProjects[projectIndex + 1]
      : null;

  const projectUrl = `${SITE_CONFIG.url}/portfolio/${project.slug}`;
  const aliases = ALTERNATE_NAMES.get(project.slug) || [];

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": project.title,
    ...(aliases.length > 0 ? { "alternateName": aliases } : {}),
    "applicationCategory": project.category,
    "operatingSystem": "Web, Android, Cloud",
    "description": project.longDescription || project.description,
    "url": projectUrl,
    "image": project.thumbnail,
    "keywords": [...project.techStack, ...aliases].join(", "),
    "provider": {
      "@type": "Organization",
      "name": SITE_CONFIG.name,
      "url": SITE_CONFIG.url,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_CONFIG.url },
      { "@type": "ListItem", "position": 2, "name": "Portfolio", "item": `${SITE_CONFIG.url}/portfolio` },
      { "@type": "ListItem", "position": 3, "name": project.title, "item": projectUrl },
    ],
  };

  return (
    <main className="bg-obsidian">
      <JsonLd data={softwareSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* 1. Cinema Hero */}
      <CaseStudyHero data={project} />

      {/* 2. Interactive Slideshow, Video & PDF Brief */}
      <CaseStudyMediaSection data={project} />

      {/* 3. Challenge & Goals */}
      <CaseStudyChallenge data={project} />

      {/* 4. Engineering Process Protocol */}
      <CaseStudyProcess process={project.process} />

      {/* 5. Results Dashboard */}
      <ResultsDashboard
        metrics={project.metrics}
        detailedResults={project.detailedResults}
      />

      {/* 6. Client Impact (Testimonial) */}
      <CaseStudyTestimonial testimonial={project.testimonial} />

      {/* 7. Navigation */}
      <ProjectNav
        prevSlug={prevProject?.slug}
        nextSlug={nextProject?.slug}
      />

      {/* 8. Final Case Study CTA */}
      <PortfolioCTA />
    </main>
  );
}
