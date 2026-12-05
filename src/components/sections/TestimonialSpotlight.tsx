"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CUSTOMER_REVIEWS } from "@/lib/reviews";

const firstColumn = CUSTOMER_REVIEWS.slice(0, 2);
const secondColumn = CUSTOMER_REVIEWS.slice(2, 4);
const thirdColumn = CUSTOMER_REVIEWS.slice(4, 6);
const fourthColumn = [CUSTOMER_REVIEWS[1], CUSTOMER_REVIEWS[4]];

export function TestimonialSpotlight() {
  return (
    <section className="bg-obsidian section-padding relative overflow-hidden border-y border-border-dim">
      <div className="z-10 mx-auto w-full px-4 md:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center mx-auto mb-12"
        >
          <div className="flex justify-center mb-6">
            <Badge variant="orange">Testimonials</Badge>
          </div>

          <h2 className="text-h2 font-display font-semibold text-text-high text-center">
            Trusted Across Real Builds
          </h2>
          <p className="text-center mt-5 text-body-lg text-text-low max-w-2xl">
            Feedback from teams running our AI agents, RPA pipelines, and full-stack platforms in production.
          </p>
        </motion.div>

        {/* 4 slow-scrolling columns in a row */}
        <div className="flex justify-center gap-5 mt-8 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] h-[480px] md:h-[540px] overflow-hidden w-full">
          <TestimonialsColumn testimonials={firstColumn} duration={36} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden sm:block" duration={44} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={40} />
          <TestimonialsColumn testimonials={fourthColumn} className="hidden xl:block" duration={48} />
        </div>

        {/* Dedicated Reviews Page CTA */}
        <div className="mt-10 flex justify-center">
          <Button
            href="/reviews"
            variant="outline"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            View All Reviews
          </Button>
        </div>
      </div>

      {/* Decorative background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent-orange/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
