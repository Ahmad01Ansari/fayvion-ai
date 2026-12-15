import { ServiceDetail } from "@/types";

export const SERVICE_DETAILS = {
  "ai-intelligent-systems": {
    title: "AI Automation, RAG & Custom AI Agents",
    slug: "ai-intelligent-systems",
    shortDescription:
      "Custom AI agents, private-data RAG pipelines, LLM integrations, computer vision, and predictive systems engineered for production.",
    description:
      "Build intelligent software that reasons over your private data, automates complex decisions, and integrates cleanly into your existing workflows.",
    icon: "Brain",
    technologies: ["OpenAI", "LangChain", "Python", "PyTorch", "PostgreSQL"],
    features: ["Custom AI Agents", "Private-Data RAG", "Computer Vision & NLP", "Model Evaluation"],
    hero: {
      badge: "AI Engineering",
      headline: "Applied AI Systems",
      subheadline: "Built for Real Workloads.",
      intro:
        "From multi-step agentic workflows and private-data RAG assistants to computer vision and forecasting—we engineer AI systems that are reliable, observable, and grounded in your data.",
      primaryCTA: { label: "Start an AI Project", href: "/contact" },
      secondaryCTA: { label: "View Case Studies", href: "/portfolio" },
      stats: [
        { label: "Architecture", value: "Agentic + RAG" },
        { label: "Data Privacy", value: "Private VPC" },
        { label: "Guardrails", value: "Eval-Tested" },
      ],
    },
    about: {
      description:
        "Generic chatbots aren't enough for real operations. We design domain-specific AI pipelines with structured outputs, citation grounding, and human-in-the-loop controls.",
      whyNeeded:
        "Unstructured documents, slow support queues, and disconnected knowledge bases keep teams busy with manual lookups instead of decisions.",
      problemsSolved: [
        "Hallucination-prone AI demos replaced by grounded RAG over your verified docs",
        "Manual triage of tickets, emails, and support requests",
        "Disconnected data silos across PDFs, databases, and internal tools",
        "Lack of cost control, latency budgets, and prompt evaluation",
      ],
    },
    solutions: [
      {
        title: "Autonomous AI Agents",
        description:
          "Tool-using agents that plan, query APIs, update CRMs, and escalate edge cases to humans cleanly.",
        icon: "Bot",
      },
      {
        title: "Private-Data RAG",
        description:
          "Hybrid vector + keyword search over internal PDFs, Notion, and SQL databases with source citations.",
        icon: "Database",
      },
      {
        title: "Document & Vision AI",
        description:
          "Extract structured JSON from invoices, forms, IDs, and inspection images using OCR + vision models.",
        icon: "Eye",
      },
      {
        title: "Predictive & Scoring Models",
        description:
          "Forecasting, anomaly detection, and churn/risk scoring trained on your historical operations.",
        icon: "TrendingUp",
      },
    ],
    capabilities: [],
    industries: ["Healthcare", "Finance", "Education", "E-commerce", "Logistics"],
    process: [
      { title: "Discovery & Feasibility", description: "Audit business goals, data readiness, and measurable ROI before building." },
      { title: "Data & RAG Prep", description: "Clean, chunk, index, and secure private datasets with access controls." },
      { title: "Agent & Prompt Design", description: "Architect tool schemas, orchestration graphs, and structured outputs." },
      { title: "Eval & Guardrails", description: "Benchmark accuracy, latency, and safety against golden test sets." },
      { title: "Production Integration", description: "Wire APIs into your app or CRM with streaming and fallback routing." },
      { title: "LLMOps & Monitoring", description: "Track token cost, drift, feedback loops, and continuous tuning." },
    ],
    techStack: [
      { category: "Recent · GenAI & Agents", items: ["OpenAI", "Anthropic Claude", "Google Gemini", "LangGraph", "CrewAI", "MCP", "Vercel AI SDK"] },
      { category: "Mid · ML, RAG & Vision", items: ["PyTorch", "LangChain", "LlamaIndex", "Hugging Face", "FastAPI", "OpenCV"] },
      { category: "Traditional · Data & Infra", items: ["Python", "TensorFlow", "scikit-learn", "PostgreSQL (pgvector)", "Pinecone", "Redis"] },
    ],
    benefits: [],
    faq: [
      {
        question: "Will our company data be used to train public AI models?",
        answer:
          "No. We configure zero-data-retention APIs or self-hosted/VPC inference so your proprietary data stays private.",
      },
      {
        question: "How do you prevent AI hallucinations?",
        answer:
          "We use strict retrieval grounding, schema-enforced structured outputs, confidence thresholds, and automated evaluation suites.",
      },
    ],
    toolLogos: [
      { name: "OpenAI", logo: "/logos/OpenAI_Logo.svg" },
      { name: "Anthropic", logo: "https://cdn.simpleicons.org/anthropic/ffffff" },
      { name: "Google Gemini", logo: "https://cdn.simpleicons.org/googlegemini/4285F4" },
      { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "PyTorch", logo: "https://cdn.simpleicons.org/pytorch/EE4C2C" },
      { name: "Hugging Face", logo: "https://cdn.simpleicons.org/huggingface/FFD21E" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED" },
    ],
    caseStudy: {
      projectSlug: "jobpilot-career-automation",
      overview:
        "Built an automated dispatch & route-optimization engine that unified fleet tracking and eliminated manual spreadsheet coordination.",
    },
    finalCTA: {
      headline: "Ready to Deploy Practical AI?",
      description: "Share your workflow bottleneck and we'll map a clear, testable AI architecture.",
      buttonLabel: "Book an AI Consultation",
    },
  },

  "intelligent-automation": {
    title: "RPA Solution Provider & AI Automation",
    slug: "intelligent-automation",
    shortDescription:
      "Enterprise RPA solution provider for Robocorp, Python, Power Automate, Intelligent Document Processing (IDP), and HubSpot/ERP workflow automation.",
    description:
      "Eliminate repetitive copy-paste operations by combining deterministic RPA bots with AI reasoning for documents, portals, SAP/ASN, and back-office systems.",
    icon: "Zap",
    technologies: ["Robocorp", "Python", "Playwright", "Power Automate", "n8n"],
    features: ["RPA & Browser Bots", "Document Processing (IDP)", "CRM/ERP Sync", "Webhook Pipelines"],
    hero: {
      badge: "Automation & RPA",
      headline: "Intelligent Automation",
      subheadline: "Zero Manual Busywork.",
      intro:
        "We build resilient RPA pipelines, browser bots, and Intelligent Document Processing (IDP) workflows that connect legacy portals, spreadsheets, and modern APIs—with clear audit logs and exception alerts.",
      primaryCTA: { label: "Automate a Workflow", href: "/contact" },
      secondaryCTA: { label: "Explore Case Studies", href: "/portfolio" },
      stats: [
        { label: "Execution", value: "24/7 Bots" },
        { label: "Exceptions", value: "Human-in-Loop" },
        { label: "Integration", value: "API + Legacy UI" },
      ],
    },
    about: {
      description:
        "Traditional RPA breaks whenever a button moves; pure AI is too unpredictable for financial or compliance steps. We combine deterministic automation with AI extraction so workflows stay fast and auditable.",
      whyNeeded:
        "Teams lose hours every week downloading PDFs, re-keying invoices, reconciling spreadsheets, and updating disconnected portals.",
      problemsSolved: [
        "Manual invoice, receipt, and form data entry into ERPs",
        "Brittle scripts that fail silently without retries or alerts",
        "Disconnected CRM, accounting, and legacy web portals",
        "Slow onboarding, reporting, and compliance checks",
      ],
    },
    solutions: [
      {
        title: "Intelligent Document Processing (IDP)",
        description:
          "Parse PDFs, scanned invoices, and forms into validated JSON ready for your ERP or database.",
        icon: "FileText",
      },
      {
        title: "Browser & Legacy Portal Bots",
        description:
          "Automate portals that lack APIs using resilient Playwright and headless browser workers.",
        icon: "Globe",
      },
      {
        title: "CRM & Back-Office Sync",
        description:
          "Bi-directional event pipelines syncing leads, billing, Slack/email alerts, and reporting.",
        icon: "RefreshCw",
      },
      {
        title: "Exception & Audit Dashboards",
        description:
          "Every bot run is logged with screenshots, retries, and instant human review for edge cases.",
        icon: "ShieldCheck",
      },
    ],
    capabilities: [],
    industries: ["Finance", "Logistics", "Healthcare", "Education", "E-commerce"],
    process: [
      { title: "Discovery & PDD", description: "Assess automation feasibility, map manual steps, and document the Process Definition (PDD)." },
      { title: "Solution Design (SDD)", description: "Architect bot workflows, credential vaults, retry rules, and fallback paths." },
      { title: "Bot Development", description: "Write modular Python, Robocorp, Playwright, or UiPath automation & IDP parsers." },
      { title: "QA & UAT Testing", description: "Run stress tests on edge cases and complete User Acceptance Testing in staging." },
      { title: "Production Rollout", description: "Deploy to orchestrator/cloud workers with scheduled triggers and alert hooks." },
      { title: "Hypercare & Support", description: "Monitor live runs, handle UI/selector updates, and tune performance post-launch." },
    ],
    techStack: [
      { category: "Recent · AI-Native Automation", items: ["n8n", "Playwright", "Robocorp", "RPA Framework", "LangGraph Agents", "OpenAI Vision IDP", "Browser-Use"] },
      { category: "Mid · Workflows & APIs", items: ["Python", "FastAPI", "Temporal", "Zapier", "Make", "Webhooks / REST"] },
      { category: "Traditional · Enterprise RPA", items: ["UiPath", "Power Automate", "Automation Anywhere", "Selenium", "Celery + Redis"] },
    ],
    benefits: [],
    faq: [
      {
        question: "Can you automate systems that don't have an API?",
        answer:
          "Yes. Using Playwright and RPA tools, our bots interact cleanly with legacy web portals, desktop apps, and spreadsheets.",
      },
      {
        question: "What happens if a document or webpage changes?",
        answer:
          "Bots validate every step, capture a diagnostic log/screenshot, pause safely, and notify your team immediately.",
      },
    ],
    toolLogos: [
      { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "Playwright", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg" },
      { name: "n8n", logo: "https://cdn.simpleicons.org/n8n/EA4B71" },
      { name: "UiPath", logo: "https://cdn.simpleicons.org/uipath/FA4616" },
      { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "Redis", logo: "https://cdn.simpleicons.org/redis/FF4438" },
    ],
    caseStudy: {
      projectSlug: "estateiq-proptech-agent",
      overview:
        "Automated multi-clinic scheduling and insurance claim workflows to reduce manual administrative overhead.",
    },
    finalCTA: {
      headline: "Stop Doing Robot Work by Hand",
      description: "Tell us which repetitive workflow eats your team's week—we'll automate it end-to-end.",
      buttonLabel: "Automate Your Workflow",
    },
  },

  "website-design": {
    title: "Full-Stack Web, SaaS & E-Commerce",
    slug: "website-design",
    shortDescription:
      "High-performance Next.js & React web platforms, SaaS products, e-commerce marketplaces, and modern digital experiences.",
    description:
      "From conversion-focused marketing sites to full-stack multi-tenant SaaS applications—engineered for speed, SEO, and clean UX.",
    icon: "Monitor",
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS"],
    features: ["Full-Stack SaaS", "Marketing & 3D Web", "E-commerce Platforms", "API & Auth Systems"],
    hero: {
      badge: "Full-Stack Web",
      headline: "Full-Stack Web & SaaS",
      subheadline: "Fast. Modern. Scalable.",
      intro:
        "We build production web applications, SaaS dashboards, e-commerce storefronts, and interactive brand websites using Next.js, TypeScript, and modern cloud databases.",
      primaryCTA: { label: "Start a Web Project", href: "/contact" },
      secondaryCTA: { label: "View Portfolio", href: "/portfolio" },
      stats: [
        { label: "Stack", value: "Next.js + TS" },
        { label: "Performance", value: "Edge & SSR" },
        { label: "Design", value: "Responsive UI" },
      ],
    },
    about: {
      description:
        "Your website and web app are your primary product surface. We pair clean, responsive UI/UX with rock-solid backend APIs, authentication, payments, and database architecture.",
      whyNeeded:
        "Slow templates, disconnected CMS setups, and fragile frontends cost conversions and slow down feature velocity.",
      problemsSolved: [
        "Slow, template-looking marketing sites that fail to convert",
        "SaaS MVPs held back by messy state management or poor API design",
        "SEO and Core Web Vitals bottlenecks on heavy client-side apps",
        "Lack of clean admin portals, CMS workflows, and analytics",
      ],
    },
    solutions: [
      {
        title: "Multi-Tenant SaaS Apps",
        description:
          "Auth, role-based access, Stripe billing, and real-time dashboards built cleanly in Next.js.",
        icon: "Layers",
      },
      {
        title: "High-Converting Brand Sites",
        description:
          "Custom animations, clean typography, technical SEO, and fast edge delivery.",
        icon: "Sparkles",
      },
      {
        title: "E-Commerce & Marketplaces",
        description:
          "Custom storefronts, fast search/filtering, inventory sync, and secure checkout flows.",
        icon: "ShoppingBag",
      },
      {
        title: "Admin & CMS Portals",
        description:
          "Tailored internal dashboards for content, bookings, and customer operations.",
        icon: "Layout",
      },
    ],
    capabilities: [],
    industries: ["Startups", "E-commerce", "SaaS", "Education", "Real Estate"],
    process: [
      { title: "Discovery & Scope", description: "Define user journeys, information architecture, and feature specs." },
      { title: "UI/UX & Prototyping", description: "Craft responsive wireframes, design tokens, and interactive flows." },
      { title: "Frontend & Motion", description: "Build accessible Next.js & React interfaces with Tailwind & Framer Motion." },
      { title: "Backend, Auth & DB", description: "Implement APIs, RBAC auth, Stripe billing, and PostgreSQL/MongoDB schemas." },
      { title: "QA, SEO & Speed", description: "Run cross-browser QA, Core Web Vitals tuning, and security checks." },
      { title: "Launch & Iteration", description: "Deploy to Vercel/edge cloud with analytics and ongoing improvements." },
    ],
    techStack: [
      { category: "Recent · Modern Full-Stack", items: ["Next.js 16 (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Framer Motion"] },
      { category: "Mid · APIs & SaaS Core", items: ["Node.js", "Prisma", "Drizzle ORM", "GraphQL", "Stripe", "NextAuth / Clerk"] },
      { category: "Traditional · Data & Edge", items: ["PostgreSQL", "MongoDB", "Redis", "REST APIs", "NGINX", "Vercel / Cloudflare"] },
    ],
    benefits: [],
    faq: [
      {
        question: "Do we get full ownership of the codebase?",
        answer: "Yes—100% of the Git repository, design tokens, and deployment configuration belong to you.",
      },
      {
        question: "Can you integrate AI features directly into our web app?",
        answer: "Yes. We regularly embed streaming AI copilots, semantic search, and automated workflows inside Next.js apps.",
      },
    ],
    toolLogos: [
      { name: "Next.js", logo: "https://cdn.simpleicons.org/nextdotjs/ffffff" },
      { name: "React", logo: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "TypeScript", logo: "https://cdn.simpleicons.org/typescript/3178C6" },
      { name: "Tailwind CSS", logo: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
      { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs/339933" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "Vercel", logo: "https://cdn.simpleicons.org/vercel/ffffff" },
    ],
    caseStudy: {
      projectSlug: "commercecore-ecommerce-suite",
      overview: "Engineered a high-speed storefront and backend platform built for smooth checkout and scale.",
    },
    finalCTA: {
      headline: "Launch a Web Platform Built to Convert",
      description: "From landing pages to full SaaS products—let's build it right the first time.",
      buttonLabel: "Start Your Web Build",
    },
  },

  "mobile-engineering": {
    title: "Android & Offline-First Mobile Apps",
    slug: "mobile-engineering",
    shortDescription:
      "Fast, reliable Android and cross-platform mobile applications built for startups, field teams, and consumer scale.",
    description:
      "We engineer responsive Android and cross-platform mobile apps with clean native UX, offline-first sync, and secure cloud backends.",
    icon: "Smartphone",
    technologies: ["Kotlin", "React Native", "Flutter", "Firebase", "TypeScript"],
    features: ["Android Development", "Cross-Platform (iOS/Android)", "Offline-First Sync", "Push & Real-Time"],
    hero: {
      badge: "Android & Mobile",
      headline: "Android & Mobile",
      subheadline: "Engineered for Daily Use.",
      intro:
        "Whether you need a native Android app in Kotlin or a single cross-platform codebase for Android and iOS, we build mobile experiences that stay fast, offline-resilient, and ready for the Play Store.",
      primaryCTA: { label: "Build a Mobile App", href: "/contact" },
      secondaryCTA: { label: "See Mobile Work", href: "/portfolio" },
      stats: [
        { label: "Primary Focus", value: "Android + iOS" },
        { label: "Architecture", value: "Offline-Ready" },
        { label: "Release", value: "Store-Ready" },
      ],
    },
    about: {
      description:
        "Mobile users uninstall slow or buggy apps immediately. We focus on smooth 60fps navigation, reliable background sync, clean battery usage, and seamless API integration.",
      whyNeeded:
        "Field teams, parents, patients, and consumers expect fast mobile access—especially on varied Android devices and spotty networks.",
      problemsSolved: [
        "Laggy hybrid apps that feel sluggish on mid-range Android devices",
        "Data loss when users go offline or switch networks",
        "Complex Play Store / App Store review rejections",
        "Disconnected mobile apps lacking real-time push alerts",
      ],
    },
    solutions: [
      {
        title: "Native Android (Kotlin)",
        description:
          "Modern Jetpack Compose UI, hardware integrations, background services, and Play Store optimization.",
        icon: "Smartphone",
      },
      {
        title: "Cross-Platform (React Native / Flutter)",
        description:
          "Shared codebase for Android & iOS with native navigation, animations, and rapid iteration.",
        icon: "Layers",
      },
      {
        title: "Offline-First & Real-Time Sync",
        description:
          "Local SQLite/Room caching that syncs automatically when connectivity returns.",
        icon: "RefreshCw",
      },
      {
        title: "Mobile AI & Push Workflows",
        description:
          "Voice/camera AI capture, biometric auth, and real-time notifications via FCM.",
        icon: "Bell",
      },
    ],
    capabilities: [],
    industries: ["Startups", "Healthcare", "Education", "Logistics", "Retail"],
    process: [
      { title: "Product & UX Flows", description: "Map thumb-friendly screens, gestures, and offline-first states." },
      { title: "Mobile Architecture", description: "Choose Native Kotlin or React Native/Flutter and local caching schemas." },
      { title: "App & API Build", description: "Develop UI, background sync, push notifications, and backend APIs." },
      { title: "Device & Network QA", description: "Test across real Android screen sizes, OS versions, and spotty networks." },
      { title: "Store Submission", description: "Prepare signed builds, store assets, and Play Store / App Store review." },
      { title: "Release & CrashOps", description: "Monitor Crashlytics, OTA updates, and OS compatibility post-launch." },
    ],
    techStack: [
      { category: "Recent · Modern Mobile", items: ["Kotlin", "Jetpack Compose", "Flutter", "React Native (New Arch)", "Expo SDK"] },
      { category: "Mid · Sync & Cloud", items: ["Firebase", "Supabase", "GraphQL", "SQLite / Room", "FCM Push", "Biometric Auth"] },
      { category: "Traditional · Native & Release", items: ["Android SDK (Java/Kotlin)", "Swift", "Retrofit / REST", "Fastlane", "Google Play Console"] },
    ],
    benefits: [],
    faq: [
      {
        question: "Should we choose Native Android (Kotlin) or Cross-Platform?",
        answer:
          "If you need deep Android hardware/background control, Kotlin is ideal. If you want both Android and iOS on one timeline and budget, React Native or Flutter is usually the best fit.",
      },
      {
        question: "Do you handle Google Play Store and App Store publishing?",
        answer: "Yes—we prepare signed builds, store metadata, privacy forms, and guide the review through approval.",
      },
    ],
    toolLogos: [
      { name: "Android", logo: "https://cdn.simpleicons.org/android/3DDC84" },
      { name: "Kotlin", logo: "https://cdn.simpleicons.org/kotlin/7F52FF" },
      { name: "React Native", logo: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "Flutter", logo: "https://cdn.simpleicons.org/flutter/02569B" },
      { name: "Firebase", logo: "https://cdn.simpleicons.org/firebase/FFCA28" },
      { name: "Supabase", logo: "https://cdn.simpleicons.org/supabase/3ECF8E" },
    ],
    caseStudy: {
      projectSlug: "musica-offline-audio",
      overview: "Built a responsive mobile experience with real-time tracking and seamless backend sync.",
    },
    finalCTA: {
      headline: "Put Your Product in Every Pocket",
      description: "Let's scope your Android or cross-platform mobile build cleanly.",
      buttonLabel: "Plan Your Mobile App",
    },
  },

  "product-enterprise-engineering": {
    title: "Custom Enterprise Software, ERP & CRM",
    slug: "product-enterprise-engineering",
    shortDescription:
      "Tailored ERPs, CRMs, internal portals, and on-demand custom software engineered around your exact business rules.",
    description:
      "When off-the-shelf tools force your team into clunky workarounds, we build custom ERPs, portals, and bespoke software that fit your operations.",
    icon: "Code2",
    technologies: ["React", "Next.js", "Node.js", "Python", "PostgreSQL"],
    features: ["Custom ERPs & CRMs", "On-Demand Solutions", "Role-Based Access", "Multi-Branch Portals"],
    hero: {
      badge: "Custom Software",
      headline: "Custom Enterprise & ERP",
      subheadline: "Engineered Around You.",
      intro:
        "From School and Healthcare ERPs to bespoke internal portals and on-demand custom solutions—we build scalable, role-secured business software tailored to how your organization actually runs.",
      primaryCTA: { label: "Scope a Custom Solution", href: "/contact" },
      secondaryCTA: { label: "View ERP Case Studies", href: "/portfolio" },
      stats: [
        { label: "Ownership", value: "100% Custom" },
        { label: "Security", value: "RBAC + Audit" },
        { label: "Scale", value: "Multi-Branch" },
      ],
    },
    about: {
      description:
        "Paying per-seat for five disconnected SaaS tools—and gluing them together with spreadsheets—doesn't scale. Custom software unifies your billing, staff, inventory, and reporting in one owned system.",
      whyNeeded:
        "Growing schools, clinics, logistics teams, and businesses outgrow spreadsheets and rigid off-the-shelf ERPs.",
      problemsSolved: [
        "Scattered spreadsheets across admissions, billing, HR, and inventory",
        "Expensive per-user SaaS licenses that still miss core workflows",
        "Lack of granular role permissions and branch-level reporting",
        "Legacy desktop software that can't be accessed remotely",
      ],
    },
    solutions: [
      {
        title: "Industry-Specific ERPs",
        description:
          "School, Healthcare, and Operations ERPs covering scheduling, billing, staff, and parent/patient portals.",
        icon: "Database",
      },
      {
        title: "Custom CRMs & Portals",
        description:
          "Client, vendor, and partner portals with live status tracking, approvals, and document sharing.",
        icon: "Users",
      },
      {
        title: "On-Demand Custom Builds",
        description:
          "Bespoke desktop/web tools, calculators, booking engines, and internal utilities built to spec.",
        icon: "Wrench",
      },
      {
        title: "Role-Based Security & Audits",
        description:
          "Granular permissions, encrypted data, and full activity logs across teams and branches.",
        icon: "ShieldCheck",
      },
    ],
    capabilities: [],
    industries: ["Education", "Healthcare", "Finance", "Logistics", "Manufacturing"],
    process: [
      { title: "Operations Audit", description: "Map every department workflow, approval rule, and permission tier." },
      { title: "System & DB Design", description: "Design normalized relational schemas, RBAC, and modular APIs." },
      { title: "Iterative Module Build", description: "Ship core modules (billing, staff, portals) in weekly review sprints." },
      { title: "Data Migration & UAT", description: "Import legacy Excel/DB records and run User Acceptance Testing." },
      { title: "Cutover & Training", description: "Deploy to production and onboard staff with clear role guides." },
      { title: "SLA Support & Scale", description: "Provide ongoing maintenance, backups, and new module expansion." },
    ],
    techStack: [
      { category: "Recent · Modern Enterprise", items: ["Next.js", "TypeScript", "FastAPI", "GraphQL", "Multi-Tenant RBAC", "Audit Trails"] },
      { category: "Mid · Business Core", items: ["React", "Node.js", "Django", "Spring Boot", "Prisma / Mongoose", "Stripe Billing"] },
      { category: "Traditional · ERP & Databases", items: ["C# / .NET Core", "Java", "PostgreSQL", "SQL Server", "MongoDB", "Redis"] },
    ],
    benefits: [],
    faq: [
      {
        question: "Can you migrate our existing Excel sheets or old database?",
        answer: "Yes. We write verified migration scripts to clean, validate, and import historical records safely.",
      },
      {
        question: "Can we start with one module and expand later?",
        answer: "Yes—we design modular architectures so you can launch high-priority workflows first and add modules over time.",
      },
    ],
    toolLogos: [
      { name: "React", logo: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs/339933" },
      { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "MongoDB", logo: "https://cdn.simpleicons.org/mongodb/47A248" },
      { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED" },
    ],
    caseStudy: {
      projectSlug: "restroflow-hospitality-pos",
      overview: "Migrated 20 years of legacy school records into a unified web-based ERP and parent portal.",
    },
    finalCTA: {
      headline: "Build Software That Fits Your Business",
      description: "Tell us what your team needs—we'll architect a clean, owned custom solution.",
      buttonLabel: "Request a Custom Quote",
    },
  },

  "cloud-infrastructure": {
    title: "Cloud, Data & Modernization",
    slug: "cloud-infrastructure",
    shortDescription:
      "Cloud-native architecture, DevOps CI/CD, BI data pipelines, and zero-downtime migration from legacy desktop or monolith systems.",
    description:
      "Modernize aging systems, unify scattered data into real-time BI dashboards, and run on resilient, automated cloud infrastructure.",
    icon: "Cloud",
    technologies: ["AWS", "Docker", "Kubernetes", "PostgreSQL", "GitHub Actions"],
    features: ["Cloud & DevOps CI/CD", "Data & BI Pipelines", "Legacy Modernization", "Security & Monitoring"],
    hero: {
      badge: "Cloud, Data & Migration",
      headline: "Cloud, Data &",
      subheadline: "Legacy Modernization.",
      intro:
        "We help teams move off fragile servers and legacy desktop software onto automated cloud infrastructure—while unifying scattered databases into clean, real-time analytics.",
      primaryCTA: { label: "Plan a Migration", href: "/contact" },
      secondaryCTA: { label: "View Infrastructure Work", href: "/portfolio" },
      stats: [
        { label: "Deployment", value: "Automated CI/CD" },
        { label: "Data", value: "Real-Time BI" },
        { label: "Migration", value: "Zero-Downtime" },
      ],
    },
    about: {
      description:
        "Downtime, manual server SSH deployments, and siloed databases slow every release. We containerize workloads, automate CI/CD, and modernize legacy apps cleanly.",
      whyNeeded:
        "Aging monoliths and disconnected databases create security risks, slow queries, and blind spots in business reporting.",
      problemsSolved: [
        "Manual, error-prone deployments and server downtime",
        "Legacy desktop or outdated web apps that block new features",
        "Scattered data across multiple databases with no unified BI view",
        "Unmonitored cloud bills and missing backup/recovery automation",
      ],
    },
    solutions: [
      {
        title: "Cloud & DevOps Automation",
        description:
          "Dockerized services, Kubernetes/ECS scaling, Terraform IaC, and automated CI/CD pipelines.",
        icon: "Cloud",
      },
      {
        title: "Legacy System Modernization",
        description:
          "Refactor desktop or monolith systems into fast, cloud-native web apps without losing data.",
        icon: "RefreshCw",
      },
      {
        title: "Data Pipelines & BI Dashboards",
        description:
          "Clean ETL pipelines and real-time reporting dashboards for finance, ops, and leadership.",
        icon: "BarChart3",
      },
      {
        title: "Observability & Hardening",
        description:
          "Automated backups, SSL/zero-trust access, error alerting, and performance monitoring.",
        icon: "ShieldCheck",
      },
    ],
    capabilities: [],
    industries: ["Enterprise SaaS", "Finance", "Healthcare", "Logistics", "Public Sector"],
    process: [
      { title: "Infra & Legacy Audit", description: "Profile bottlenecks, cloud spend, security gaps, and legacy dependencies." },
      { title: "Target Cloud Blueprint", description: "Design VPCs, containers, CI/CD, and data warehouse architecture." },
      { title: "IaC & Pipeline Setup", description: "Provision Terraform/Docker infra and automated GitHub Actions." },
      { title: "Phased Migration & ETL", description: "Cut over services and sync data pipelines with zero-downtime rollbacks." },
      { title: "Security & Load QA", description: "Verify failover, SSL/zero-trust policies, and peak traffic resilience." },
      { title: "SRE & Cost Governance", description: "Enable Grafana/Prometheus alerts, automated backups, and cost tuning." },
    ],
    techStack: [
      { category: "Recent · Cloud-Native & Data", items: ["Kubernetes", "Terraform", "OpenTelemetry", "dbt", "Snowflake", "GitHub Actions"] },
      { category: "Mid · Containers & Monitoring", items: ["Docker", "Prometheus", "Grafana", "Cloudflare", "Redis", "NGINX"] },
      { category: "Traditional · Cloud & Databases", items: ["AWS", "Microsoft Azure", "Google Cloud (GCP)", "Linux", "PostgreSQL", "SQL Server"] },
    ],
    benefits: [],
    faq: [
      {
        question: "Can you modernize our old system without shutting down daily work?",
        answer:
          "Yes. We use phased cutovers, dual-write syncs, and staging verification so your team experiences zero disruption.",
      },
      {
        question: "Can you deploy inside our existing AWS, Azure, or GCP account?",
        answer: "Yes—everything is provisioned directly in your own cloud accounts with clean Infrastructure-as-Code.",
      },
    ],
    toolLogos: [
      { name: "AWS", logo: "/logos/Amazon_Web_Services_Logo.svg" },
      { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "Kubernetes", logo: "https://cdn.simpleicons.org/kubernetes/326CE5" },
      { name: "Terraform", logo: "https://cdn.simpleicons.org/terraform/7B42BC" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "Grafana", logo: "https://cdn.simpleicons.org/grafana/F46800" },
    ],
    caseStudy: {
      projectSlug: "enterprise-rpa-automation",
      overview: "Modernized critical public infrastructure into resilient, high-availability cloud microservices.",
    },
    finalCTA: {
      headline: "Modernize Your Stack & Data",
      description: "Let's audit your current setup and build a clean, resilient cloud roadmap.",
      buttonLabel: "Book an Architecture Review",
    },
  },
} satisfies Record<string, ServiceDetail>;
