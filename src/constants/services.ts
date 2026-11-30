import { Service } from "@/types";

export const SERVICES: Service[] = [
  {
    title: "AI & Intelligent Systems",
    slug: "ai-intelligent-systems",
    shortDescription:
      "Custom AI agents, LLMs, RAG pipelines, computer vision, and predictive systems engineered for real production workloads.",
    description:
      "Push the boundaries of what's possible with custom AI agents, large language models (LLMs), and predictive analytics systems that learn and adapt to your business data.",
    icon: "Brain",
    technologies: ["OpenAI", "PyTorch", "TensorFlow", "LangChain"],
    features: ["Generative AI", "Custom AI Agents", "RAG & Knowledge Bases", "NLP & Computer Vision"],
  },
  {
    title: "Intelligent Automation (RPA+AI)",
    slug: "intelligent-automation",
    shortDescription:
      "Enterprise RPA, autonomous workflows, Intelligent Document Processing (IDP), and CRM/ERP automation at scale.",
    description:
      "We eliminate operational friction by replacing repetitive manual tasks with high-reliability autonomous agents and intelligent software workflows.",
    icon: "Zap",
    technologies: ["UiPath", "Power Automate", "Python", "OpenAI"],
    features: ["Robotic Process Automation", "Intelligent Workflows", "AI Document Processing", "CRM & ERP Automation"],
  },
  {
    title: "Full-Stack Web & SaaS",
    slug: "website-design",
    shortDescription:
      "High-performance Next.js & React web platforms, SaaS products, e-commerce marketplaces, and modern digital experiences.",
    description:
      "We craft visually stunning, high-performance websites, SaaS platforms, and digital experiences that blend aesthetic excellence with technical precision.",
    icon: "Monitor",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: ["SaaS & Web Apps", "Marketing & 3D Sites", "E-commerce Platforms", "UI/UX Engineering"],
  },
  {
    title: "Android & Mobile Apps",
    slug: "mobile-engineering",
    shortDescription:
      "Fast, reliable Android and cross-platform mobile applications built for startups, field teams, and consumer scale.",
    description:
      "We develop high-performance Android and cross-platform mobile applications that prioritize user experience, offline resilience, and backend reliability.",
    icon: "Smartphone",
    technologies: ["Kotlin", "React Native", "Flutter", "Swift"],
    features: ["Android Native & Kotlin", "Cross-Platform Apps", "Offline-First Sync", "Mobile Backend APIs"],
  },
  {
    title: "Custom Enterprise & ERP",
    slug: "product-enterprise-engineering",
    shortDescription:
      "Tailored ERPs, CRMs, internal portals, and on-demand custom software built around your exact business operations.",
    description:
      "From custom-built ERPs and CRMs to on-demand internal platforms, we engineer scalable, high-performance software tailored to your exact operational rules.",
    icon: "Code2",
    technologies: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    features: ["Custom ERP & CRM", "On-Demand Solutions", "Internal Portals", "Role-Based Security"],
  },
  {
    title: "Cloud, Data & Modernization",
    slug: "cloud-infrastructure",
    shortDescription:
      "Cloud-native architecture, DevOps CI/CD, BI data pipelines, and zero-downtime migration from legacy desktop/monolith apps.",
    description:
      "We modernize legacy systems, build resilient cloud infrastructure, and engineer real-time data pipelines for linear scalability and high availability.",
    icon: "Cloud",
    technologies: ["AWS", "Docker", "Kubernetes", "PostgreSQL"],
    features: ["Cloud & DevOps", "Legacy Modernization", "Data & BI Pipelines", "Zero-Downtime Migration"],
  },
];
