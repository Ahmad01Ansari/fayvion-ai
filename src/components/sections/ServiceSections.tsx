"use client";

import { Container } from "../ui/Container";
import { Badge } from "../ui/Badge";
import { ServiceSolution, ServiceCapability, ServiceProcess } from "@/types";
import { motion } from "framer-motion";
import * as IconMap from "lucide-react";
import React from "react";

// Animation Variants
const fadeInUp: any = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};

const staggerContainer: any = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.05,
    }
  },
  viewport: { once: true }
};

const staggerItem: any = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" }
};

// --- About Service ---
export function ServiceAbout({ data }: { data: { description: string, whyNeeded: string, problemsSolved: string[] } }) {
  return (
    <section className="section-padding bg-transparent border-t border-border-dim/50 relative z-10">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto ">
        <div className="p-8 sm:p-12 lg:p-16 bg-obsidian/80 backdrop-blur-xl border border-border-dim rounded-xl grid lg:grid-cols-2 gap-16 md:gap-24 text-reveal-container shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-orange/5 to-transparent pointer-events-none" />
          <motion.div {...fadeInUp}>
            <Badge className="mb-6">Perspective</Badge>
            <h2 className="text-h2 font-display font-medium text-text-high mb-8 tracking-tight">
              The Blueprint for <span className="text-accent-orange">Intelligent Scale.</span>
            </h2>
            <p className="text-body-lg text-text-low leading-relaxed mb-8">
              {data.description}
            </p>
          </motion.div>
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-xl font-mono text-text-high mb-6 flex items-center">
               <span className="text-accent-orange mr-4">❯</span>
               Why Now?
            </h3>
            <p className="text-body text-text-low mb-12 font-mono text-sm leading-relaxed border-l border-border-dim pl-6 py-2">
              {data.whyNeeded}
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {data.problemsSolved.map((problem) => (
                <div key={problem} className="flex gap-3 group">
                  <span className="text-accent-orange font-mono text-sm group-hover:translate-x-1 transition-transform">❯</span>
                  <span className="text-sm font-mono text-text-high opacity-70 group-hover:opacity-100 transition-all">{problem}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- Solutions Grid ---
export function SolutionsGrid({ solutions }: { solutions: ServiceSolution[] }) {
  return (
    <section className="section-padding bg-transparent relative overflow-hidden z-10" id="solutions">
      <div className="absolute top-0 right-0 w-1/3 h-px bg-gradient-to-l from-accent-orange/30 to-transparent" />
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto ">
        <motion.div {...fadeInUp} className="mb-16">
          <Badge variant="dim" className="mb-6">Core Solutions</Badge>
          <h2 className="text-h2 font-display font-semibold text-text-high tracking-tight">
             Built to <span className="text-gradient-orange">Dominate Complexity.</span>
          </h2>
        </motion.div>
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-l border-t border-border-dim"
        >
          {solutions.map((solution) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const IconRender = (IconMap as any)[solution.icon] || IconMap.Code2;
            return (
              <motion.div 
                key={solution.title} 
                variants={staggerItem}
                className="group p-10 border-r border-b border-border-dim relative overflow-hidden transition-colors bg-obsidian/80 backdrop-blur-md hover:bg-surface-100/90"
              >
                {/* Full Circle Border meeting at Bottom-Right */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent-orange to-accent-neon group-hover:w-full transition-all duration-500 ease-in-out z-20" />
                <div className="absolute top-0 right-0 w-[2px] h-0 bg-gradient-to-b from-accent-neon to-accent-orange group-hover:h-full transition-all duration-500 delay-500 ease-in-out z-20" />
                <div className="absolute top-0 left-0 w-[2px] h-0 bg-gradient-to-b from-accent-orange to-accent-neon group-hover:h-full transition-all duration-500 ease-in-out z-20" />
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent-orange to-accent-neon group-hover:w-full transition-all duration-500 delay-500 ease-in-out z-20" />

                <div className="relative z-10">
                  <div className="w-10 h-10 mb-8 text-text-high opacity-30 group-hover:opacity-100 group-hover:text-accent-orange transition-all duration-500">
                    <IconRender size={32} strokeWidth={1} />
                  </div>
                  <h3 className="text-xl font-display font-medium text-text-high mb-4">
                    {solution.title}
                  </h3>
                  <p className="text-sm font-mono text-text-low leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">
                    {solution.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// --- Tech Stack ---
import { OrbitingTechStack } from "@/components/ui/orbiting-tech-stack";

export function TechStackCards({ techStack, toolLogos }: { techStack: { category: string, items: string[] }[], toolLogos?: { name: string, logo: string }[] }) {
  if (!techStack || techStack.length === 0) return null;
  
  const hasLogos = toolLogos && toolLogos.length > 0;

  return (
    <section className="section-padding bg-transparent relative z-10 overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto ">
        <motion.div {...fadeInUp} className="mb-16 text-center relative z-20">
          <Badge variant="dim" className="mb-6">Elite Tech Stack</Badge>
          <h2 className="text-h2 font-display font-medium text-text-high tracking-tight">
            The <span className="text-accent-orange">Machinery</span> Behind the Code.
          </h2>
        </motion.div>
        
        <div className="flex flex-col xl:flex-row items-center gap-16">
          {/* 3D Orbiting Logos Animation */}
          {hasLogos && (
            <motion.div {...fadeInUp} className="w-full xl:w-1/2 flex items-center justify-center">
              <div className="scale-75 sm:scale-100">
                <OrbitingTechStack logos={toolLogos} />
              </div>
            </motion.div>
          )}

          {/* Categorized List Grid */}
          <div className={`w-full ${hasLogos ? 'xl:w-1/2' : ''} relative z-20`}>
            <div className={`grid md:grid-cols-2 gap-8 ${!hasLogos ? 'lg:grid-cols-4' : ''}`}>
              {techStack.map((category, idx) => (
                <motion.div 
                  key={category.category} 
                  {...fadeInUp}
                  transition={{ ...fadeInUp.transition, delay: idx * 0.1 }}
                  className="p-8 border border-border-dim bg-obsidian/80 backdrop-blur-md rounded-sm"
                >
                  <div className="text-[10px] font-mono text-text-low uppercase tracking-[0.2em] mb-6">
                    {category.category}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span key={item} className="px-3 py-1.5 bg-surface-100 border border-border-dim text-xs font-mono text-text-high rounded-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { RadialOrbitalTimeline, TimelineItem } from "@/components/ui/radial-orbital-timeline";

// --- Process Timeline ---
export function ProcessTimeline({ process }: { process: ServiceProcess[] }) {
  // Map standard Lucide icons based on sequence
  const ICONS = [
    IconMap.Search,
    IconMap.PenTool,
    IconMap.Code,
    IconMap.FlaskConical,
    IconMap.Rocket,
    IconMap.RefreshCw,
    IconMap.Settings
  ];

  const timelineData: TimelineItem[] = process.map((step, index) => {
    // Connect to the next node if it's not the last one
    const relatedIds = index < process.length - 1 ? [index + 2] : [];
    
    // Assign varying visual status and energy to make the UI look dynamic and active
    let status: "completed" | "in-progress" | "pending" = "pending";
    if (index === 0) status = "completed";
    else if (index === 1) status = "in-progress";

    const energy = Math.max(20, 100 - (index * 15));
    const Icon = ICONS[index % ICONS.length];

    return {
      id: index + 1,
      title: step.title,
      date: `Phase 0${index + 1}`,
      content: step.description,
      category: step.title, // User requested the original contents here instead of "Step X"
      icon: Icon,
      relatedIds,
      status,
      energy,
    };
  });

  return (
    <section className="section-padding bg-transparent relative z-10" id="process">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto mb-2 text-center relative z-20 pointer-events-none">
        <Badge className="mb-6 pointer-events-auto">Engineering Process</Badge>
        <h2 className="text-h2 font-display font-semibold text-text-high tracking-tight">
          The <span className="text-gradient-orange">Factory Protocol.</span>
        </h2>
      </div>
      
      {/* 3D Interactive Timeline */}
      <div className="w-full relative">
        <RadialOrbitalTimeline timelineData={timelineData} />
      </div>
    </section>
  );
}
