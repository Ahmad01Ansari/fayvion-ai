import { getPortfolioBySlug, getPortfolioProjects } from "@/app/actions/portfolio";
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
import { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data: project } = await getPortfolioBySlug(slug);

  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Case Study`,
    description: project.description,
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

  return (
    <main className="bg-obsidian">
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
