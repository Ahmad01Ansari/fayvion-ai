"use client";

import {
  AboutHero,
  AboutStory,
  AboutValues,
  AboutProcess,
  AboutTech,
  AboutFinalCTA,
} from "@/components/about/AboutSections";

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
