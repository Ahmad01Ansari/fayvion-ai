"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  Layers,
  Sparkles,
} from "lucide-react";
import { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { PortfolioMediaShowcase } from "@/components/portfolio/PortfolioMediaShowcase";

export function PortfolioShowcaseClient({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));

    return ["All", ...unique];
  }, [projects]);

  const [activeCategory, setActiveCategory] = useState("All");

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All") return projects;

    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <main className="bg-obsidian min-h-screen relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[440px] bg-accent-orange/10 blur-[150px] rounded-full" />

      {/* Hero Header */}
      <section className="relative z-10 pt-32 pb-12 border-b border-border-dim/60">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <Badge variant="orange" className="mb-5">
              Domain Product &amp; System Showcase
            </Badge>
            <h1 className="text-h1 font-display font-semibold text-text-high tracking-tight">
              Real-World Builds Across{" "}
              <span className="text-accent-orange">Every Domain.</span>
            </h1>
            <p className="mt-5 text-body-lg text-text-low max-w-2xl leading-relaxed">
              Explore what each system is capable of, the real-world operational friction it solves,
              interactive screenshot slideshows, demo videos, and downloadable architecture briefs.
            </p>
          </motion.div>

          {/* Domain Filter Bar */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                    isActive
                      ? "bg-accent-orange text-white border-accent-orange shadow-[0_0_24px_rgba(40,123,255,0.28)]"
                      : "bg-surface-100/70 text-text-low border-border-dim hover:border-border-glow hover:text-text-high"
                  }`}
                >
                  {cat === "All" && <Layers className="w-3.5 h-3.5" />}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Stacked Full-Width Domain Showcases */}
      <section className="relative z-10 py-16 space-y-12">
        <Container>
          <div className="space-y-12">
            {visibleProjects.map((project, index) => {
              const slides =
                project.screenshots && project.screenshots.length > 0
                  ? project.screenshots
                  : [project.thumbnail];

              const capabilities =
                project.capabilities && project.capabilities.length > 0
                  ? project.capabilities
                  : project.goals;

              const problemText = project.realWorldProblem || project.challenge;

              return (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: Math.min(index, 2) * 0.06 }}
                  className="glass-card rounded-3xl border border-border-dim hover:border-border-glow transition-colors p-6 sm:p-8 lg:p-10"
                >
                  <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left Column: Domain, Functionality, Real-World Problem */}
                    <div className="lg:col-span-6 space-y-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-mono text-text-low/70">
                          0{index + 1}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-neon/35 bg-accent-neon/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-accent-neon">
                          <Sparkles className="w-3 h-3" />
                          {project.category}
                        </span>
                        {project.featured && (
                          <Badge variant="orange">Featured</Badge>
                        )}
                      </div>

                      <div>
                        <h2 className="text-2xl sm:text-3xl font-display font-semibold text-text-high tracking-tight">
                          {project.title}
                        </h2>
                        <p className="mt-3 text-sm sm:text-base text-text-low leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Real-World Problem Solved */}
                      <div className="rounded-2xl bg-surface-100/80 border border-border-dim/80 p-5">
                        <div className="text-[11px] font-mono uppercase tracking-widest text-accent-orange mb-2">
                          Real-World Problem Solved
                        </div>
                        <p className="text-sm text-text-high/90 leading-relaxed">
                          {problemText}
                        </p>
                      </div>

                      {/* Core Functionality & Capabilities */}
                      {capabilities && capabilities.length > 0 && (
                        <div>
                          <div className="text-[11px] font-mono uppercase tracking-widest text-text-low mb-3">
                            What It&apos;s Capable Of
                          </div>
                          <ul className="space-y-2.5">
                            {capabilities.map((cap, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-sm text-text-low">
                                <CheckCircle2 className="w-4 h-4 text-emerald-trace shrink-0 mt-0.5" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Key Metrics */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div className="grid grid-cols-3 gap-3 pt-2">
                          {project.metrics.slice(0, 3).map((m, i) => (
                            <div
                              key={i}
                              className="rounded-xl bg-surface-100/60 border border-border-dim/70 px-3.5 py-3"
                            >
                              <div className="text-lg sm:text-xl font-display font-bold text-text-high">
                                {m.value}
                              </div>
                              <div className="text-[10px] font-mono uppercase tracking-wider text-text-low mt-0.5">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tech Stack + Actions */}
                      <div className="pt-2 space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-surface-200/80 text-text-low border border-border-dim/60"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <Link
                            href={`/portfolio/${project.slug}`}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover text-white text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
                          >
                            <span>Full Case Study</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>

                          {project.pdfUrl && (
                            <a
                              href={project.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border-dim bg-surface-100/80 text-text-high hover:border-accent-neon hover:text-accent-neon text-xs font-mono uppercase tracking-wider transition-colors"
                            >
                              <FileDown className="w-3.5 h-3.5" />
                              <span>Capability PDF</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Interactive Slideshow / Video / PDF Viewer */}
                    <div className="lg:col-span-6">
                      <PortfolioMediaShowcase
                        title={project.title}
                        slides={slides}
                        captions={project.slideshowCaptions}
                        videoUrl={project.video}
                        pdfUrl={project.pdfUrl}
                        liveUrl={project.liveUrl}
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 pb-24 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="glass-card rounded-3xl border border-border-dim p-8 md:p-12 text-center">
          <h2 className="text-h3 font-display font-semibold text-text-high">
            Want a live walkthrough or custom build in your domain?
          </h2>
          <p className="mt-3 text-body text-text-low max-w-xl mx-auto">
            Tell us your workflow or product goals and we&apos;ll share a tailored architecture plan and timeline.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover text-white font-mono text-xs uppercase tracking-widest font-bold transition-colors"
            >
              <span>Request a Live Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
