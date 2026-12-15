"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Badge } from "../ui/Badge";
import {
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  ShoppingBag,
  Rocket,
  Cloud,
  CheckCircle2,
  ArrowRight,
  FileText,
  Sparkles,
} from "lucide-react";

interface IndustryItem {
  id: string;
  name: string;
  description: string;
  renderPreview: () => React.ReactNode;
}

const ALL_INDUSTRIES: IndustryItem[] = [
  {
    id: "education",
    name: "Education",
    description: "School ERPs & Portals",
    renderPreview: () => (
      <div className="flex flex-col justify-between h-full gap-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#00F5D4] bg-[#00F5D4]/10 border border-[#00F5D4]/25 px-2.5 py-0.5 rounded-full">
            <GraduationCap size={12} /> Campus Portal
          </span>
          <span className="text-[11px] font-mono text-text-low">3,842 Students</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono bg-obsidian/70 border border-border-dim/60 rounded-lg px-3 py-2">
            <span className="text-text-high">Daily Attendance Sync</span>
            <span className="text-[#00F5D4]">94.2%</span>
          </div>
          <div className="flex items-center justify-between text-xs font-mono bg-obsidian/70 border border-border-dim/60 rounded-lg px-3 py-2">
            <span className="text-text-high">Auto Fee &amp; Exam Alerts</span>
            <span className="text-[#00D4FF]">Parent App</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "healthcare",
    name: "Healthcare",
    description: "Patient Management",
    renderPreview: () => (
      <div className="flex flex-col justify-between h-full gap-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#00D4FF] bg-[#00D4FF]/10 border border-[#00D4FF]/25 px-2.5 py-0.5 rounded-full">
            <HeartPulse size={12} /> HIPAA Pipeline
          </span>
          <span className="text-[11px] font-mono text-text-low">12 Clinics</span>
        </div>
        <div className="flex items-center justify-between gap-2 bg-obsidian/70 border border-border-dim/60 rounded-lg p-3">
          <div className="text-center flex-1">
            <div className="text-[10px] font-mono text-text-low">01</div>
            <div className="text-xs font-mono text-text-high font-semibold">Intake</div>
          </div>
          <ArrowRight size={14} className="text-[#00D4FF] shrink-0" />
          <div className="text-center flex-1">
            <div className="text-[10px] font-mono text-[#00F5D4]">02</div>
            <div className="text-xs font-mono text-[#00F5D4] font-semibold">AI Triage</div>
          </div>
          <ArrowRight size={14} className="text-[#287BFF] shrink-0" />
          <div className="text-center flex-1">
            <div className="text-[10px] font-mono text-text-low">03</div>
            <div className="text-xs font-mono text-text-high font-semibold">EHR Sync</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "finance",
    name: "Finance",
    description: "Secure Portals & RPA",
    renderPreview: () => (
      <div className="flex flex-col justify-between h-full gap-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#287BFF] bg-[#287BFF]/10 border border-[#287BFF]/30 px-2.5 py-0.5 rounded-full">
            <ShieldCheck size={12} /> IDP + RPA Bot
          </span>
          <span className="text-[11px] font-mono text-[#00F5D4]">0 Exceptions</span>
        </div>
        <div className="bg-obsidian/70 border border-border-dim/60 rounded-lg p-3 font-mono text-xs space-y-1.5">
          <div className="flex items-center justify-between text-text-low">
            <span className="inline-flex items-center gap-1.5"><FileText size={12} /> INV-2026-841.pdf</span>
            <span className="text-[#00D4FF]">Parsed</span>
          </div>
          <div className="flex items-center justify-between text-text-high font-semibold">
            <span>Ledger Reconciled</span>
            <span className="inline-flex items-center gap-1 text-[#00F5D4]"><CheckCircle2 size={12} /> $48,200</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "ecommerce",
    name: "Retail & E-commerce",
    description: "B2B/B2C Marketplaces",
    renderPreview: () => (
      <div className="flex flex-col justify-between h-full gap-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#00D4FF] bg-[#00D4FF]/10 border border-[#00D4FF]/25 px-2.5 py-0.5 rounded-full">
            <ShoppingBag size={12} /> Smart Routing
          </span>
          <span className="text-[11px] font-mono text-text-low">Sub-40ms</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center font-mono">
          <div className="bg-obsidian/70 border border-border-dim/60 rounded-lg py-2 px-1">
            <div className="text-xs font-bold text-text-high">AI Search</div>
            <div className="text-[10px] text-[#00D4FF]">+34% Conv.</div>
          </div>
          <div className="bg-obsidian/70 border border-border-dim/60 rounded-lg py-2 px-1">
            <div className="text-xs font-bold text-text-high">Inventory</div>
            <div className="text-[10px] text-[#00F5D4]">Live Sync</div>
          </div>
          <div className="bg-obsidian/70 border border-border-dim/60 rounded-lg py-2 px-1">
            <div className="text-xs font-bold text-text-high">Checkout</div>
            <div className="text-[10px] text-text-low">Multi-Pay</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "startups",
    name: "Startups",
    description: "MVP Development",
    renderPreview: () => (
      <div className="flex flex-col justify-between h-full gap-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#00F5D4] bg-[#00F5D4]/10 border border-[#00F5D4]/25 px-2.5 py-0.5 rounded-full">
            <Rocket size={12} /> 6-Week Launch
          </span>
          <span className="text-[11px] font-mono text-text-low">Idea → Prod</span>
        </div>
        <div className="space-y-1.5 font-mono text-xs">
          <div className="flex items-center justify-between text-text-high">
            <span>Wk 1–2 · Auth &amp; Core API</span>
            <CheckCircle2 size={13} className="text-[#00F5D4]" />
          </div>
          <div className="flex items-center justify-between text-text-high">
            <span className="inline-flex items-center gap-1">Wk 3–4 · AI Copilot <Sparkles size={11} className="text-[#00D4FF]" /></span>
            <CheckCircle2 size={13} className="text-[#00D4FF]" />
          </div>
          <div className="flex items-center justify-between text-text-high">
            <span>Wk 5–6 · Billing &amp; Deploy</span>
            <span className="text-[10px] text-[#287BFF] font-bold">LIVE</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "saas",
    name: "Enterprise SaaS",
    description: "Cloud Architecture",
    renderPreview: () => (
      <div className="flex flex-col justify-between h-full gap-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#6D28D9] bg-[#6D28D9]/15 border border-[#6D28D9]/40 px-2.5 py-0.5 rounded-full">
            <Cloud size={12} /> Multi-Tenant
          </span>
          <span className="text-[11px] font-mono text-[#00F5D4]">99.99% SLA</span>
        </div>
        <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
          <div className="bg-obsidian/70 border border-border-dim/60 rounded-lg px-2.5 py-2 flex items-center justify-between">
            <span className="text-text-high">us-east</span>
            <span className="text-[#00F5D4]">14ms</span>
          </div>
          <div className="bg-obsidian/70 border border-border-dim/60 rounded-lg px-2.5 py-2 flex items-center justify-between">
            <span className="text-text-high">eu-west</span>
            <span className="text-[#00D4FF]">18ms</span>
          </div>
          <div className="bg-obsidian/70 border border-border-dim/60 rounded-lg px-2.5 py-2 flex items-center justify-between">
            <span className="text-text-high">ap-south</span>
            <span className="text-[#287BFF]">22ms</span>
          </div>
          <div className="bg-obsidian/70 border border-border-dim/60 rounded-lg px-2.5 py-2 flex items-center justify-between">
            <span className="text-text-high">Isolated VPC</span>
            <span className="text-[#00F5D4]">ON</span>
          </div>
        </div>
      </div>
    ),
  },
];

const COLUMN_1 = [ALL_INDUSTRIES[0], ALL_INDUSTRIES[3]];
const COLUMN_2 = [ALL_INDUSTRIES[1], ALL_INDUSTRIES[4]];
const COLUMN_3 = [ALL_INDUSTRIES[2], ALL_INDUSTRIES[5]];

const IndustryCard = ({ industry, index }: { industry: IndustryItem; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48, rotateX: 16, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.35, margin: "0px 0px -40px 0px" }}
      transition={{
        duration: 0.9,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group relative w-full overflow-hidden rounded-xl border border-border-dim bg-surface-100 will-change-transform shadow-lg hover:shadow-[0_20px_50px_rgba(40,123,255,0.16)] transition-shadow duration-500"
    >
      <div className="relative min-h-[250px] flex flex-col justify-between p-6 overflow-hidden">
        {/* Subtle top-right ambient radial glow */}
        <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-accent-orange/10 blur-3xl group-hover:bg-accent-neon/15 transition-colors duration-500 pointer-events-none" />

        {/* Domain-specific workflow preview */}
        <div className="relative z-20 mb-5">{industry.renderPreview()}</div>

        {/* Footer title */}
        <div className="relative z-20 pt-3 border-t border-border-dim/60">
          <h3 className="text-xl font-mono text-white mb-0.5 flex items-center font-bold">
            <span className="text-accent-orange mr-2">❯</span>
            {industry.name}
          </h3>
          <p className="text-text-low font-mono text-xs uppercase tracking-widest font-semibold">
            {industry.description}
          </p>
        </div>

        {/* Animated Borders */}
        <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent-orange to-accent-neon group-hover:w-full transition-all duration-500 ease-in-out z-30" />
        <div className="absolute top-0 right-0 w-[2px] h-0 bg-gradient-to-b from-accent-neon to-accent-orange group-hover:h-full transition-all duration-500 delay-500 ease-in-out z-30" />
        <div className="absolute top-0 left-0 w-[2px] h-0 bg-gradient-to-b from-accent-orange to-accent-neon group-hover:h-full transition-all duration-500 ease-in-out z-30" />
        <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent-orange to-accent-neon group-hover:w-full transition-all duration-500 delay-500 ease-in-out z-30" />
      </div>
    </motion.div>
  );
};

export function IndustryBento() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Counter-scrolling 3-column parallax
  const yCol1 = useTransform(scrollYProgress, [0, 1], [70, -45]);
  const yCol2 = useTransform(scrollYProgress, [0, 1], [-55, 55]);
  const yCol3 = useTransform(scrollYProgress, [0, 1], [105, -65]);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-obsidian relative overflow-hidden" id="industries">
      <div className="w-full px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-50 place-self-center text-center flex flex-col items-center mb-10 md:mb-16"
        >
          <Badge variant="dim" className="mb-6 mx-auto inline-flex">Industries We Serve</Badge>

          <h2 className="text-h2 font-display font-medium text-text-high tracking-tight mb-6 flex flex-wrap justify-center items-center">
            <span className="text-accent-orange opacity-50 mr-2 drop-shadow-sm">{"//"}</span>
            Built for your domain.
          </h2>

          <p className="text-gray-300 max-w-2xl font-mono text-base leading-relaxed border-l-2 border-accent-orange/50 pl-6 mx-auto text-left">
            We understand that every industry has unique compliance, scalability, and workflow constraints. Explore the domains we dominate.
          </p>
        </motion.div>

        {/* Scroll-Driven Counter-Parallax 3-Column Gallery */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 pt-4 pb-16"
          style={{ perspective: "1200px" }}
        >
          <motion.div style={{ y: yCol1 }} className="flex flex-col gap-4 md:gap-6 mt-0 lg:mt-10 will-change-transform">
            {COLUMN_1.map((industry, idx) => (
              <IndustryCard key={industry.id} industry={industry} index={idx} />
            ))}
          </motion.div>

          <motion.div style={{ y: yCol2 }} className="flex flex-col gap-4 md:gap-6 will-change-transform">
            {COLUMN_2.map((industry, idx) => (
              <IndustryCard key={industry.id} industry={industry} index={idx} />
            ))}
          </motion.div>

          <motion.div style={{ y: yCol3 }} className="flex flex-col gap-4 md:gap-6 mt-0 lg:mt-20 will-change-transform">
            {COLUMN_3.map((industry, idx) => (
              <IndustryCard key={industry.id} industry={industry} index={idx} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
