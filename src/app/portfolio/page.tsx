import { getPortfolioProjects } from "@/app/actions/portfolio";
import { PortfolioShowcaseClient } from "@/components/portfolio/PortfolioShowcaseClient";

export const revalidate = 60;

export const metadata = {
  title: "Portfolio & Domain Showcase",
  description:
    "Explore FAYVION AI domain builds across Career Tech, Media AI, PropTech, Mobile Audio, Hospitality POS, E-Commerce, and Enterprise RPA.",
};

export default async function PortfolioPage() {
  const { data: projects = [] } = await getPortfolioProjects();

  return <PortfolioShowcaseClient projects={projects} />;
}
