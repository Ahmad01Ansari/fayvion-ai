"use client";

import { TerminalHero } from "../animations/TerminalHero";
import { Magnetic } from "../animations/Magnetic";
import { Button } from "../ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedShaderBackground } from "../animations/animated-shader-background";
import { AnimatedGroup } from "../animations/animated-group";
import { TextEffect } from "../animations/text-effect";

export function HeroSection() {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-obsidian pt-24 pb-16">
      {/* Background Shader replaces NetworkGraph */}
      <AnimatedShaderBackground />

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20 mx-auto -translate-y-8 lg:-translate-y-12">
        <div className="flex flex-col lg:flex-row justify-between items-center w-full gap-16 lg:gap-24 xl:gap-32">

          {/* Left Column - Content */}
          <div className="flex flex-col items-start w-full lg:w-5/12 xl:w-1/2 max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-display font-bold text-text-high leading-[1.1] mb-6">
              <AnimatedGroup preset="slide" className="flex flex-col gap-2">
                <TextEffect per="word" preset="blur">
                  Believe. Build.
                </TextEffect>
                <div className="text-white drop-shadow-[0_0_18px_rgba(0,212,255,0.65)]">
                  <TextEffect per="word" preset="blur" delay={0.3}>
                    Beyond Limits.
                  </TextEffect>
                </div>
              </AnimatedGroup>
            </h1>

            <AnimatedGroup preset="fade" variants={{ container: { visible: { transition: { delayChildren: 0.6 } } } }}>
              <p className="text-body-lg text-text-low mb-10 max-w-2xl font-mono text-sm leading-relaxed border-l border-border-dim pl-4">
                Engineering a smarter tomorrow. We build AI &amp; Intelligent Automation (RPA), full-stack web platforms, Android apps, and custom software solutions built for scale.
              </p>
            </AnimatedGroup>

            <AnimatedGroup preset="slide" variants={{ container: { visible: { transition: { delayChildren: 0.8, staggerChildren: 0.1 } } } }} className="flex flex-wrap items-center gap-4 mt-2">
              <Magnetic intensity={0.2}>
                <div>
                  <Link href="/contact">
                    <Button size="lg" className="group">
                      Get Started
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </Magnetic>

              <Magnetic intensity={0.1}>
                <div>
                  <Link href="/services">
                    <Button variant="outline" size="lg">
                      Our Solutions
                    </Button>
                  </Link>
                </div>
              </Magnetic>
            </AnimatedGroup>
          </div>

          {/* Right Column - Terminal Mockup */}
          <AnimatedGroup preset="zoom" variants={{ container: { visible: { transition: { delayChildren: 0.5 } } } }} className="w-full lg:w-6/12 xl:w-[45%] lg:mt-12">
            <TerminalHero />
          </AnimatedGroup>

        </div>
      </div>
    </section>
  );
}
