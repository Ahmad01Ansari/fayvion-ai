import {
  Target,
  Zap,
  ShieldCheck,
  Code2,
  Layers,
  Users,
} from "lucide-react";

export const ABOUT_PILLARS = [
  { label: "Core Focus", value: "AI & RPA" },
  { label: "Web & Cloud", value: "Full-Stack" },
  { label: "Mobile", value: "Android" },
  { label: "Delivery", value: "Custom" },
];

export const CORE_VALUES = [
  {
    icon: Code2,
    title: "Automation First",
    desc: "Repetitive manual work slows teams down. We design intelligent workflows and RPA pipelines that let people focus on high-value decisions.",
  },
  {
    icon: Zap,
    title: "Speed With Substance",
    desc: "We ship fast without cutting architectural corners—clean TypeScript, modular APIs, and production-ready deployments from day one.",
  },
  {
    icon: ShieldCheck,
    title: "Production Rigor",
    desc: "Every system is built for reliability, clear error handling, and security—so your software holds up under real-world traffic.",
  },
  {
    icon: Target,
    title: "Outcome-Driven",
    desc: "We measure success by measurable business impact: hours saved, faster turnaround, and products users actually enjoy using.",
  },
  {
    icon: Layers,
    title: "Built to Evolve",
    desc: "No rigid templates or throwaway prototypes. We architect extensible foundations that grow smoothly as your company expands.",
  },
  {
    icon: Users,
    title: "Radical Clarity",
    desc: "Direct communication, honest technical trade-offs, and transparent timelines—no vanity metrics or unnecessary jargon.",
  },
];

export const ENGINEERING_PROTOCOL = [
  {
    step: "01 · Discovery",
    title: "Workflow & System Audit",
    desc: "Map bottlenecks, manual processes, and technical requirements before writing a line of code.",
  },
  {
    step: "02 · Architecture",
    title: "Blueprint & Stack Design",
    desc: "Define data models, AI/automation pipelines, and UI architecture tailored to your scale.",
  },
  {
    step: "03 · Build",
    title: "Full-Stack & AI Engineering",
    desc: "Iterative sprints delivering web apps, Android builds, and intelligent automation agents.",
  },
  {
    step: "04 · Harden",
    title: "Testing & Security",
    desc: "End-to-end validation, performance tuning, and edge-case verification.",
  },
  {
    step: "05 · Launch",
    title: "Deployment & Evolution",
    desc: "Smooth production rollout with ongoing monitoring, iteration, and support.",
  },
];
