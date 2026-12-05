"use client";
import React from "react";
import { motion } from "framer-motion";
import { IdenticonAvatar } from "@/components/ui/IdenticonAvatar";

export interface TestimonialItem {
  text: string;
  image?: string;
  name: string;
  role: string;
  project?: string;
  linkedinUrl?: string;
}

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: TestimonialItem[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 36,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role, project, linkedinUrl }, i) => (
                <div className="p-7 rounded-2xl border border-border-dim shadow-lg glass-card max-w-[300px] w-full" key={i}>
                  {project && (
                    <div className="mb-3 inline-flex items-center rounded-full border border-border-dim bg-surface-100/70 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-accent-neon">
                      {project}
                    </div>
                  )}
                  <div className="text-text-low text-sm leading-relaxed">&quot;{text}&quot;</div>
                  <div className="flex items-center gap-3 mt-5">
                    <IdenticonAvatar name={name} image={image} size={40} />
                    <div className="flex flex-col min-w-0">
                      {linkedinUrl ? (
                        <a
                          href={linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold tracking-tight text-text-high hover:text-accent-orange transition-colors leading-tight text-sm truncate"
                        >
                          {name}
                        </a>
                      ) : (
                        <div className="font-semibold tracking-tight text-text-high leading-tight text-sm truncate">
                          {name}
                        </div>
                      )}
                      <div className="leading-tight text-accent-orange tracking-tight text-xs mt-1">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
