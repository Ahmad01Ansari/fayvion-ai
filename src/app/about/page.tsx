import type { Metadata } from "next";
import {
  AboutHero,
  AboutStory,
  AboutValues,
  AboutProcess,
  AboutTech,
  AboutFinalCTA,
} from "@/components/about/AboutSections";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet FAYVION AI — an engineering-first AI, RPA, and full-stack software studio building production systems.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main className="bg-obsidian">
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutProcess />
      <AboutTech />
      <AboutFinalCTA />
    </main>
  );
}
