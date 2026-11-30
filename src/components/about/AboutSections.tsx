"use client";

import React from "react";
import { Badge } from "../ui/Badge";
import { BackgroundPaths } from "../ui/background-paths";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  ABOUT_PILLARS,
  CORE_VALUES,
  ENGINEERING_PROTOCOL,
} from "@/constants/about";
import Image from "next/image";
import Link from "next/link";

// ── 1. About Hero ──
export function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden bg-obsidian">
      <BackgroundPaths />
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-accent-orange/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute -left-20 top-1/4 w-[400px] h-[400px] bg-accent-neon/5 blur-[120px] rounded-full pointer-events-none" />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto relative z-10">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Badge variant="orange" className="mb-8 uppercase tracking-[0.3em]">
              About FAYVION AI
            </Badge>
            <h1 className="text-display lg:text-[96px] font-display font-bold text-text-high leading-[0.9] mb-10 tracking-tighter">
              Believe. Build.{" "}
              <span className="text-gradient-orange">Beyond.</span>
            </h1>

            <div className="flex flex-col md:flex-row gap-10 items-start">
              <p className="text-lg sm:text-xl text-text-low max-w-xl leading-relaxed font-mono border-l-2 border-accent-orange pl-6">
                FAYVION AI is an AI-first software engineering studio building intelligent automation (RPA), full-stack web platforms, Android apps, and custom digital systems.
              </p>

              <div className="pt-1">
                <div className="text-[10px] font-mono text-accent-neon uppercase tracking-widest mb-3">
                  Our Mission
                </div>
                <p className="text-sm font-mono text-text-high max-w-xs leading-relaxed">
                  Engineering a smarter tomorrow—turning ambitious ideas and manual bottlenecks into reliable, scalable software.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── 2. Who We Are & Focus Pillars ──
export function AboutStory() {
  return (
    <section className="section-padding bg-surface-100 border-y border-border-dim">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7">
            <Badge variant="dim" className="mb-6">Why We Build</Badge>
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-text-high tracking-tight mb-8">
              Software That Works <br />
              <span className="text-accent-neon">While You Scale.</span>
            </h2>
            <div className="space-y-5 text-text-low font-mono text-sm leading-relaxed">
              <p>
                Too many organizations are held back by fragmented tools, repetitive manual workflows, and rigid off-the-shelf software that doesn&apos;t fit how they actually operate.
              </p>
              <p>
                At FAYVION AI, we combine applied artificial intelligence, robotic process automation, and full-stack product engineering to build systems tailored around your exact goals—from custom web platforms and Android apps to autonomous AI agents.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-px bg-border-dim/30 border border-border-dim rounded-xl overflow-hidden">
            {ABOUT_PILLARS.map((m) => (
              <div
                key={m.label}
                className="bg-obsidian p-8 text-center transition-colors hover:bg-surface-200"
              >
                <div className="text-2xl lg:text-3xl font-display font-bold text-text-high mb-2">
                  {m.value}
                </div>
                <div className="text-[10px] font-mono text-accent-neon uppercase tracking-[0.2em]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 3. Core Principles ──
export function AboutValues() {
  return (
    <section className="section-padding bg-obsidian relative">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="orange" className="mb-4">How We Think</Badge>
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-text-high tracking-tight">
            Engineering <span className="text-gradient-orange">Principles.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {CORE_VALUES.map((val) => (
            <motion.div
              key={val.title}
              whileHover={{ y: -4 }}
              className="p-8 bg-surface-100 border border-border-dim hover:border-accent-orange rounded-xl transition-all group"
            >
              <div className="mb-5 text-accent-orange group-hover:scale-110 transition-transform origin-left">
                <val.icon size={26} />
              </div>
              <h3 className="text-lg font-display font-bold text-text-high mb-3 tracking-tight">
                {val.title}
              </h3>
              <p className="text-xs font-mono text-text-low leading-relaxed">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 4. How We Deliver (5-Stage Process) ──
export function AboutProcess() {
  return (
    <section className="section-padding bg-surface-100 border-y border-border-dim relative overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto">
        <div className="mb-16">
          <Badge variant="dim" className="mb-4">The Process</Badge>
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-text-high tracking-tight">
            From Idea to <span className="text-accent-neon">Production.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-px bg-border-dim/30 border border-border-dim rounded-xl overflow-hidden">
          {ENGINEERING_PROTOCOL.map((p) => (
            <div
              key={p.step}
              className="bg-obsidian p-8 hover:bg-surface-200/60 transition-colors group"
            >
              <div className="mb-8">
                <div className="text-[11px] font-mono text-accent-neon uppercase tracking-widest mb-2">
                  {p.step}
                </div>
                <h4 className="text-base font-display font-bold text-text-high leading-tight">
                  {p.title}
                </h4>
              </div>
              <p className="text-xs font-mono text-text-low leading-relaxed group-hover:text-text-high transition-colors">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 5. Technology Stack Marquee ──
export function AboutTech() {
  const TECH_LOGOS = [
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  ];

  return (
    <section className="py-16 bg-surface-100 border-b border-border-dim overflow-hidden">
      <div className="text-center mb-12">
        <div className="text-[10px] font-mono text-text-low uppercase tracking-[0.4em]">
          Core Technology Stack
        </div>
      </div>
      <div className="flex gap-20 animate-marquee whitespace-nowrap group">
        {[...TECH_LOGOS, ...TECH_LOGOS].map((tech, i) => (
          <div
            key={i}
            className="flex items-center gap-5 opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
          >
            <Image
              src={tech.icon}
              alt={tech.name}
              width={36}
              height={36}
              className="w-9 h-9 object-contain"
            />
            <span className="text-xl font-display font-bold text-text-high tracking-tight uppercase">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── 6. Final CTA ──
export function AboutFinalCTA() {
  return (
    <section className="py-24 lg:py-36 bg-obsidian relative overflow-hidden">
      <div className="absolute inset-x-1/4 h-px bg-gradient-to-r from-transparent via-accent-orange/50 to-transparent top-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(40,123,255,0.08),transparent)] pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-7xl font-display font-bold text-text-high mb-8 tracking-tighter leading-[0.95]">
            Ready to Build{" "}
            <span className="text-gradient-orange">Something Real?</span>
          </h2>
          <p className="text-base sm:text-lg font-mono text-text-low mb-12 max-w-2xl mx-auto leading-relaxed">
            Tell us what you&apos;re trying to automate or launch—we&apos;ll help you architect and ship it cleanly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 rounded-lg bg-accent-orange hover:bg-accent-orange-hover text-white font-bold transition-all shadow-lg shadow-accent-orange/20"
            >
              Start a Project <ArrowRight size={18} />
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto px-10 py-4 rounded-lg bg-surface-100 text-text-high border border-border-dim font-bold hover:bg-surface-200 transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
