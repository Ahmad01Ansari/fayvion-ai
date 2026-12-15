"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ExternalLink, MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { IdenticonAvatar } from "@/components/ui/IdenticonAvatar";
import { CUSTOMER_REVIEWS, ReviewCategory } from "@/lib/reviews";

const CATEGORIES: ("All" | ReviewCategory)[] = [
  "All",
  "AI & Agents",
  "RPA & Automation",
  "Full-Stack & Apps",
];

export default function ReviewsPage() {
  const [activeCategory, setActiveCategory] = useState<"All" | ReviewCategory>("All");

  const filteredReviews =
    activeCategory === "All"
      ? CUSTOMER_REVIEWS
      : CUSTOMER_REVIEWS.filter((review) => review.category === activeCategory);

  return (
    <main className="bg-obsidian min-h-screen relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-accent-orange/10 blur-[140px] rounded-full" />

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-12 px-4 md:px-8 max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex justify-center mb-5">
            <Badge variant="orange">Client Feedback</Badge>
          </div>
          <h1 className="text-h1 font-display font-semibold text-text-high tracking-tight">
            Verified Project <span className="text-accent-orange">Reviews</span>
          </h1>
          <p className="mt-5 text-body-lg text-text-low max-w-2xl mx-auto">
            Read detailed feedback from teams using our AI agents, Robocorp &amp; Python RPA pipelines,
            and full-stack applications in production.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? "bg-accent-orange text-white border-accent-orange shadow-[0_0_24px_rgba(40,123,255,0.28)]"
                    : "bg-surface-100/70 text-text-low border-border-dim hover:border-border-glow hover:text-text-high"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="relative z-10 pb-20 px-4 md:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="glass-card rounded-2xl border border-border-dim hover:border-border-glow transition-colors p-7 flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Project Badge & Rating */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center rounded-full border border-border-dim bg-surface-100/80 px-3 py-1 text-[11px] font-medium tracking-wide text-accent-neon">
                    {review.project}
                  </span>
                  <div className="flex items-center gap-0.5 text-accent-orange" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Review Quote */}
                <p className="text-text-high/90 text-sm leading-relaxed">
                  &quot;{review.text}&quot;
                </p>

                {/* Outcome Highlight */}
                <div className="mt-5 rounded-xl bg-surface-100/70 border border-border-dim/80 px-3.5 py-2.5 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-trace shrink-0 mt-0.5" />
                  <span className="text-xs text-text-low leading-snug">{review.outcome}</span>
                </div>

                {/* Tech Stack Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {review.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-200/70 text-text-low border border-border-dim/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reviewer Profile Footer */}
              <div className="mt-6 pt-5 border-t border-border-dim/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <IdenticonAvatar name={review.name} image={review.image} size={42} />
                  <div className="min-w-0">
                    {review.linkedinUrl ? (
                      <a
                        href={review.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-sm text-text-high hover:text-accent-orange transition-colors truncate"
                      >
                        <span className="truncate">{review.name}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ) : (
                      <div className="font-semibold text-sm text-text-high truncate">
                        {review.name}
                      </div>
                    )}
                    <div className="text-xs text-accent-orange truncate mt-0.5">
                      {review.role}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-text-low/80 mt-0.5">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{review.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 pb-24 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="glass-card rounded-3xl border border-border-dim p-8 md:p-12 text-center">
          <h2 className="text-h3 font-display font-semibold text-text-high">
            Ready to build your next AI or automation system?
          </h2>
          <p className="mt-3 text-body text-text-low max-w-xl mx-auto">
            Share your workflow or product requirements and we&apos;ll map out a clean, scalable implementation.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              href="/contact"
              variant="primary"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Start a Project
            </Button>
            <Button href="/portfolio" variant="ghost" size="md">
              Explore Portfolio
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
