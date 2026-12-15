"use client";

import { Container } from "../ui/Container";
import { Badge } from "../ui/Badge";
import { ServiceCapability, FAQItem } from "@/types";
import { motion } from "framer-motion";
import { Plus, Minus, ArrowRight, CheckCircle2 } from "lucide-react";
import * as IconMap from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/Button";
import { PORTFOLIO_PROJECTS } from "@/constants/portfolio";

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
      staggerChildren: 0.1,
    }
  },
  viewport: { once: true }
};

const staggerItem: any = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" }
};

// --- Capabilities List ---
export function CapabilitiesList({ capabilities }: { capabilities: ServiceCapability[] }) {
  return (
    <section className="section-padding bg-transparent relative z-10" id="capabilities">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto ">
        <motion.div {...fadeInUp} className="mb-16">
          <Badge className="mb-6">Core Capabilities</Badge>
          <h2 className="text-h2 font-display font-medium text-text-high tracking-tight">
            High-Performance <span className="text-accent-orange">Modules.</span>
          </h2>
        </motion.div>
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {capabilities.map((cap, index) => (
            <motion.div 
              key={cap.title} 
              variants={staggerItem}
              className="group p-8 border border-border-dim bg-obsidian/80 backdrop-blur-md transition-all hover:border-accent-orange/30 rounded-sm"
            >
              <div className="grid lg:grid-cols-4 gap-8 items-center">
                <div className="flex items-center gap-6">
                  <span className="font-mono text-xs text-text-low opacity-40">0{index + 1}</span>
                  <h3 className="text-xl font-display font-medium text-text-high">{cap.title}</h3>
                </div>
                <div className="lg:col-span-2 text-sm font-mono text-text-low leading-relaxed">
                  {cap.description}
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono text-accent-orange uppercase tracking-widest mb-1">Business Outcome</div>
                  <div className="text-sm font-mono text-text-high">{cap.outcome}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// --- Benefits Grid ---
export function BenefitsGrid({ benefits }: { benefits: { title: string, description: string, icon: string }[] }) {
  return (
    <section className="section-padding bg-transparent relative z-10">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto ">
        <motion.div {...fadeInUp} className="mb-16 text-center">
          <Badge variant="dim" className="mb-6">Business Value</Badge>
          <h2 className="text-h2 font-display font-medium text-text-high tracking-tight">
             Measurable <span className="text-gradient-orange">Impact.</span>
          </h2>
        </motion.div>
        <motion.div 
          variants={staggerContainer}
          whileInView="whileInView"
          initial="initial"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((benefit) => (
            <motion.div 
              key={benefit.title} 
              variants={staggerItem}
              className="group p-8 md:p-10 border border-border-dim bg-obsidian/60 backdrop-blur-md relative overflow-hidden transition-all duration-300 hover:bg-surface-100/90 shadow-xl"
            >
              {/* Circle Line Animation on Hover */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent-orange to-accent-neon group-hover:w-full transition-all duration-500 ease-in-out z-20" />
              <div className="absolute top-0 right-0 w-[2px] h-0 bg-gradient-to-b from-accent-neon to-accent-orange group-hover:h-full transition-all duration-500 delay-500 ease-in-out z-20" />
              <div className="absolute top-0 left-0 w-[2px] h-0 bg-gradient-to-b from-accent-orange to-accent-neon group-hover:h-full transition-all duration-500 ease-in-out z-20" />
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent-orange to-accent-neon group-hover:w-full transition-all duration-500 delay-500 ease-in-out z-20" />

              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-xl md:text-2xl font-display font-bold text-text-high mb-4 group-hover:text-accent-orange transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="text-base font-mono text-text-low leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// --- Detailed FAQ ---
export function DetailedFAQ({ faq }: { faq: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-transparent border-t border-border-dim/50 relative z-10" id="faq">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto max-w-5xl">
        <motion.div {...fadeInUp} className="mb-16 text-center">
          <Badge variant="dim" className="mb-6">F.A.Q.</Badge>
          <h2 className="text-h2 font-display font-medium text-text-high">Common Questions.</h2>
        </motion.div>
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {faq.map((item, index) => (
            <motion.div 
              key={item.question} 
              variants={staggerItem}
              className="border border-border-dim bg-obsidian/80 backdrop-blur-md rounded-sm overflow-hidden"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between group"
              >
                <span className="font-mono text-sm text-text-high group-hover:text-accent-orange transition-colors">
                  {item.question}
                </span>
                {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
              </button>
              {openIndex === index && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="px-6 pb-6 text-sm font-mono text-text-low leading-relaxed"
                >
                  {item.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// --- Final CTA ---
import { AnimatedFeatureSpotlight } from "@/components/ui/feature-spotlight";
import { Sparkles, Calendar } from "lucide-react";

export function FinalCTASection({ data }: { data: { headline: string, description: string, buttonLabel: string } }) {
  // Extracting parts of the headline for visual styling if it has a period
  const parts = data.headline.split('.');
  const firstPart = parts[0];
  const secondPart = parts.length > 1 ? parts.slice(1).join('.').trim() : '';

  return (
    <section className="section-padding bg-transparent relative overflow-hidden z-10">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto max-w-7xl">
        <AnimatedFeatureSpotlight
          preheaderIcon={<Sparkles className="h-4 w-4" />}
          preheaderText="Ready to Transform?"
          heading={
            <>
              {firstPart}
              {secondPart && <><span className="text-accent-orange">.</span> <br className="hidden sm:block" /> {secondPart}</>}
            </>
          }
          description={data.description}
          buttonText={data.buttonLabel}
          buttonProps={{ 
            href: "/contact",
            icon: <Calendar size={18} />
          }}
          // Using a premium, relevant dark tech unsplash image 
          imageUrl="https://images.unsplash.com/photo-1639322537504-6427a16b0a28?q=80&w=1000&auto=format&fit=crop&bg=000000"
          imageAlt="Engineering the future"
        />
      </div>
    </section>
  );
}

// --- Industry Verticals ---
export function IndustryVerticals({ industries }: { industries: (string | { name: string; useCase: string })[] }) {
  return (
    <section className="section-padding bg-transparent border-y border-border-dim/50 relative z-10">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto ">
        <motion.div {...fadeInUp} className="mb-16">
          <Badge className="mb-6">Domain Expertise</Badge>
          <h2 className="text-h2 font-display font-medium text-text-high tracking-tight">
             Sectors We <span className="text-accent-orange">Empower.</span>
          </h2>
        </motion.div>
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {industries.map((industry, index) => {
            const isObject = typeof industry === 'object';
            const name = isObject ? industry.name : industry;
            const useCase = isObject ? industry.useCase : null;

            return (
              <motion.div 
                key={`${name}-${index}`} 
                variants={staggerItem}
                className="p-8 border border-border-dim bg-obsidian/80 backdrop-blur-md flex flex-col justify-center gap-4 group hover:border-accent-orange transition-all duration-500 rounded-sm"
              >
                <span className="text-xs font-mono text-text-high opacity-40 group-hover:opacity-100 group-hover:text-accent-orange uppercase tracking-[0.2em] transition-all">
                  {name}
                </span>
                {useCase && (
                  <p className="text-xs font-mono text-text-low leading-relaxed opacity-0 group-hover:opacity-60 h-0 group-hover:h-auto overflow-hidden transition-all duration-500">
                    {useCase}
                  </p>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// --- Demo Showcase ---
export function DemoShowcase({ slug: _slug }: { slug: string }) {
  return (
    <section className="section-padding bg-transparent relative overflow-hidden z-10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-border-dim to-transparent pointer-events-none" />
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto ">
        <motion.div {...fadeInUp} className="mb-16 text-center">
          <Badge variant="dim" className="mb-6">The Lab</Badge>
          <h2 className="text-h2 font-display font-medium text-text-high tracking-tight">
             Experience the <span className="text-gradient-orange">Prototype.</span>
          </h2>
        </motion.div>
        <motion.div {...fadeInUp} className="aspect-video w-full border border-border-dim bg-surface-100 relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2600&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-1000" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-obsidian/80 p-10 backdrop-blur-md border border-border-dim text-center">
                <div className="text-xs font-mono text-accent-orange uppercase tracking-widest mb-4">Autonomous Bot Analysis</div>
                <h3 className="text-xl font-display text-text-high mb-6">Real-time Process Stream & Decision Logic</h3>
                <div className="flex justify-center gap-4 mb-6">
                  <div className="px-3 py-1 bg-accent-orange/10 border border-accent-orange/30 rounded-full text-[10px] font-mono text-accent-orange uppercase tracking-widest">
                    Live Logs
                  </div>
                  <div className="px-3 py-1 bg-surface-100 border border-border-dim rounded-full text-[10px] font-mono text-text-low uppercase tracking-widest">
                    Execution Node 07
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border border-accent-orange flex items-center justify-center mx-auto text-accent-orange hover:bg-accent-orange hover:text-obsidian transition-all cursor-pointer">
                   <IconMap.Play size={20} fill="currentColor" />
                </div>
              </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// --- Case Study Highlight ---
import { BarChart, Bar, BarXAxis, Grid, ChartTooltip, LinearGradient, BarLineIndicator } from "@/components/ui/bar-chart";

export function CaseStudyHighlight({ caseStudy }: { caseStudy: { projectSlug: string, overview?: string, chart?: any } }) {
  const matchedProject = PORTFOLIO_PROJECTS.find((p) => p.slug === caseStudy.projectSlug);

  return (
    <section className="section-padding bg-transparent relative overflow-hidden z-10">
      <div className="absolute bottom-0 right-0 w-1/2 h-full bg-accent-orange/5 blur-3xl pointer-events-none" />
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto ">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeInUp}>
            <Badge className="mb-6">Case Study</Badge>
            <h2 className="text-h2 font-display font-medium text-text-high mb-8 tracking-tight">
               Proven results in <span className="text-accent-orange">Production.</span>
            </h2>
            <p className="text-body-lg text-text-low leading-relaxed mb-12 font-mono text-sm border-l border-accent-orange pl-8">
              {caseStudy.overview}
            </p>
            <Button size="lg" href={`/portfolio/${caseStudy.projectSlug}`} className="group drop-shadow-lg shadow-accent-orange/50">
              Read Detailed Case Study
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
          <motion.div 
            {...fadeInUp}
            className="w-full bg-obsidian/80 backdrop-blur-md border border-border-dim relative overflow-hidden group rounded-sm p-6"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent-orange/10 to-transparent pointer-events-none" />
            {caseStudy.chart ? (
              <div className="relative z-10">
                 <div className="font-mono text-sm text-text-high mb-6 tracking-widest">{caseStudy.chart.title}</div>
                 <div className="w-full h-[300px]">
                   <BarChart data={caseStudy.chart.data} xDataKey={caseStudy.chart.xKey} barGap={0}>
                     <LinearGradient
                       from="var(--color-accent-orange)"
                       id="noGapGradient"
                       to="transparent"
                     />
                     <Grid horizontal />
                     <Bar
                       dataKey={caseStudy.chart.dataKey}
                       fill="url(#noGapGradient)"
                       lineCap="butt"
                       stroke="var(--color-accent-orange)"
                     />
                     <BarXAxis />
                     <ChartTooltip showCrosshair={false} showDots={false} />
                     <BarLineIndicator data={caseStudy.chart.data} valueKey={caseStudy.chart.dataKey} xKey={caseStudy.chart.xKey} stroke="var(--color-accent-neon)" />
                   </BarChart>
                 </div>
              </div>
            ) : (
              <div className="relative z-10 min-h-[260px] flex flex-col justify-center p-6 sm:p-8">
                <div className="font-mono text-[10px] text-accent-neon uppercase mb-3 tracking-widest">
                  {matchedProject ? `${matchedProject.industry} · ${matchedProject.timeline}` : "Production Deployment"}
                </div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-text-high mb-6">
                  {matchedProject?.title || "Verified Architecture"}
                </div>
                {matchedProject?.metrics?.length ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-border-dim/60">
                    {matchedProject.metrics.slice(0, 3).map((m) => (
                      <div key={m.label}>
                        <div className="text-xl sm:text-2xl font-display font-bold text-accent-orange">{m.value}</div>
                        <div className="text-[10px] font-mono text-text-low uppercase tracking-wider mt-1">{m.label}</div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- Platform Integrations ---
export function ToolBrandLogos({ logos }: { logos: { name: string, logo: string }[] }) {
  // Utility to repeat icons enough times to ensure seamless infinite scroll
  const repeatedIcons = (icons: any[], repeat = 8) => Array.from({ length: repeat }).flatMap(() => icons);
  
  // Split logos into two rows, or duplicate if there are very few
  const midPoint = Math.ceil(logos.length / 2);
  const row1Logos = logos.length > 3 ? logos.slice(0, midPoint) : logos;
  const row2Logos = logos.length > 3 ? logos.slice(midPoint) : logos;

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-obsidian border-y border-border-dim/50 z-10">
      {/* Dark dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Content */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Badge variant="dim" className="mb-6">⚡ Integrations</Badge>
        
        <h2 className="text-4xl lg:text-5xl xl:text-6xl font-display font-bold tracking-tight text-text-high">
          Platform <span className="text-accent-orange">Integrations.</span>
        </h2>
        
        <p className="mt-6 text-body-lg text-text-low max-w-2xl mx-auto font-mono leading-relaxed">
          Top tier enterprise apps and frameworks integrated seamlessly with your workflow.
        </p>
        
        <Button href="/contact" size="lg" className="mt-10 shadow-[0_0_20px_rgba(40,123,255,0.3)] hover:shadow-[0_0_30px_rgba(40,123,255,0.5)] transition-shadow">
          Get started
          <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      {/* Full-width Carousel */}
      <div className="mt-20 overflow-hidden relative pb-4 w-full">
        {/* Row 1 (Scrolls Left) */}
        <div className="flex gap-8 md:gap-12 whitespace-nowrap animate-scroll-left w-max pl-8">
          {repeatedIcons(row1Logos, 8).map((tool, i) => (
            <div key={`r1-${tool.name}-${i}`} className="h-16 w-16 md:h-20 md:w-20 flex-shrink-0 rounded-full bg-surface-100/50 backdrop-blur-md border border-border-dim shadow-lg flex items-center justify-center group hover:border-accent-orange/50 transition-colors">
              <img 
                src={tool.logo} 
                alt={tool.name} 
                className="h-8 w-8 md:h-10 md:w-10 object-contain brightness-0 invert opacity-60 group-hover:opacity-100 transition-opacity" 
                onError={(e) => {
                  (e.target as any).style.display = 'none';
                  (e.target as any).nextSibling.style.display = 'block';
                }}
              />
              <span className="hidden font-mono text-[10px] text-accent-orange uppercase tracking-widest text-center px-2">
                {tool.name}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2 (Scrolls Right) */}
        <div className="flex gap-8 md:gap-12 whitespace-nowrap mt-8 md:mt-10 animate-scroll-right w-max pl-8">
          {repeatedIcons(row2Logos, 8).map((tool, i) => (
            <div key={`r2-${tool.name}-${i}`} className="h-16 w-16 md:h-20 md:w-20 flex-shrink-0 rounded-full bg-surface-100/50 backdrop-blur-md border border-border-dim shadow-lg flex items-center justify-center group hover:border-accent-orange/50 transition-colors">
              <img 
                src={tool.logo} 
                alt={tool.name} 
                className="h-8 w-8 md:h-10 md:w-10 object-contain brightness-0 invert opacity-60 group-hover:opacity-100 transition-opacity" 
                onError={(e) => {
                  (e.target as any).style.display = 'none';
                  (e.target as any).nextSibling.style.display = 'block';
                }}
              />
              <span className="hidden font-mono text-[10px] text-accent-orange uppercase tracking-widest text-center px-2">
                {tool.name}
              </span>
            </div>
          ))}
        </div>

        {/* Fade overlays for the full screen width */}
        <div className="absolute left-0 top-0 h-full w-24 md:w-64 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-24 md:w-64 bg-gradient-to-l from-obsidian via-obsidian/80 to-transparent pointer-events-none" />
      </div>
    </section>
  );
}


export function ServiceDeliverables() {
  const deliverables = [
    {
      title: "Full Source Code",
      desc: "Clean, well-structured Git repository with 100% client ownership.",
    },
    {
      title: "CI/CD & Deployment",
      desc: "Automated build pipelines deployed to your cloud or app stores.",
    },
    {
      title: "Architecture & Docs",
      desc: "Clear API specs, database schemas, and setup documentation.",
    },
    {
      title: "Post-Launch Support",
      desc: "Monitoring, bug fixes, and iteration guidance after go-live.",
    },
  ];

  return (
    <section className="py-16 bg-surface-100/60 border-y border-border-dim relative z-10">
      <Container>
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Badge variant="dim" className="mb-3">Deliverables</Badge>
            <h2 className="text-3xl font-display font-bold text-text-high tracking-tight">
              What You <span className="text-accent-neon">Receive.</span>
            </h2>
          </div>
          <p className="text-xs font-mono text-text-low max-w-md">
            Every engagement ships with clear, verifiable engineering artifacts—no black boxes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {deliverables.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-xl border border-border-dim bg-obsidian/80 hover:border-accent-orange/60 transition-colors"
            >
              <div className="flex items-center gap-2 text-sm font-display font-bold text-text-high mb-2">
                <CheckCircle2 size={16} className="text-[#00F5D4] shrink-0" />
                <span>{item.title}</span>
              </div>
              <p className="text-xs font-mono text-text-low leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
