import { Project } from "@/types";

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    title: "JobPilot: AI Job Matching & Application Automation",
    slug: "jobpilot-career-automation",
    client: "FAYVION AI Product Lab",
    industry: "Career Tech & AI Agents",
    category: "Career Tech & AI Agents",
    status: "Featured",
    publishStatus: "published",
    order: 1,
    description:
      "Automated multi-portal job discovery, resume parsing, and human-in-the-loop application tracking built to eliminate repetitive portal entry.",
    longDescription:
      "Job seekers and placement teams lose hours every day copying the same profile details across fragmented job boards and tracking statuses in messy spreadsheets. JobPilot combines structured resume extraction, semantic role matching, Playwright-assisted form autofill, and live run telemetry into one unified workspace.",
    realWorldProblem:
      "Job seekers and placement teams lose hours manually tailoring resumes, filling repetitive portal forms, and tracking applications across fragmented spreadsheets.",
    capabilities: [
      "Automated multi-portal job discovery & semantic role matching",
      "Structured resume extraction & ATS keyword alignment",
      "Intelligent form autofill with human-in-the-loop batch confirmation",
      "Live run telemetry, status pipeline & follow-up reminders",
    ],
    services: ["AI Systems", "Browser Automation", "Full-Stack Web"],
    techStack: ["Next.js", "TypeScript", "Bun", "Python", "Playwright", "PostgreSQL"],
    thumbnail:
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332487/fayvionai/portfolio/jobpilot-career-automation-slide-1.png",
    screenshots: [
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332487/fayvionai/portfolio/jobpilot-career-automation-slide-1.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332492/fayvionai/portfolio/jobpilot-career-automation-slide-2.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332496/fayvionai/portfolio/jobpilot-career-automation-slide-3.png",
    ],
    slideshowCaptions: [
      "JobPilot Command Dashboard — Real-time pipeline & matched roles",
      "Live Automation Run — Supervised portal execution & status tracking",
      "Smart Form Autofill — Structured resume & work-auth field mapping",
    ],
    pdfUrl: "/docs/portfolio/jobpilot-career-automation.pdf",
    challenge:
      "Repetitive multi-page job portal forms and scattered tracking spreadsheets caused candidate drop-off and missed follow-ups.",
    solution:
      "Built an end-to-end automation workspace with resume parsing, supervised Playwright autofill, and a centralized application pipeline.",
    goals: [
      "Cut manual form entry time by over 80%",
      "Keep human-in-the-loop approval before every submission",
      "Centralize all application stages and follow-up telemetry",
    ],
    process: [
      {
        step: "Resume & Profile Parsing",
        description: "Extract structured experience, skills, and work-authorization answers into a canonical profile.",
      },
      {
        step: "Role Discovery & Scoring",
        description: "Rank incoming job listings against candidate skills and target role preferences.",
      },
      {
        step: "Supervised Autofill & Tracking",
        description: "Pre-fill application forms with batch confirmation and log every submission outcome.",
      },
    ],
    results: "8x Faster Applications | 85% Manual Entry Saved | 100% Pipeline Visibility",
    metrics: [
      { label: "Application Speed", value: "8x" },
      { label: "Manual Entry Saved", value: "85%" },
      { label: "Pipeline Visibility", value: "100%" },
    ],
    timeline: "Production",
    featured: true,
  },
  {
    title: "Omnicast AI: Audio & Content Repurposing Engine",
    slug: "omnicast-ai-media-engine",
    client: "Digital Media & Creator Teams",
    industry: "Media & Content AI",
    category: "Media & Content AI",
    status: "Featured",
    publishStatus: "published",
    order: 2,
    description:
      "Multi-modal AI pipeline that transforms hour-long recordings into speaker-diarized transcripts, chapters, clips, and tone-matched drafts.",
    longDescription:
      "Podcasts, webinars, and founder interviews hold high-signal insights, but manual editing and repurposing routinely takes 3–5 days. Omnicast AI automates chunked media ingestion, speaker diarization, semantic topic segmentation, and voice-preserving synthesis into one review workspace.",
    realWorldProblem:
      "Turning hour-long podcasts, interviews, and webinars into social clips, newsletters, and show notes takes editorial teams 3–5 days and loses the speaker's natural voice.",
    capabilities: [
      "Chunked media ingestion with speaker-diarized transcription",
      "Semantic topic segmentation & high-retention hook detection",
      "Tone-preserving LinkedIn, X, and newsletter draft synthesis",
      "Side-by-side timestamped editor review & scheduled export",
    ],
    services: ["Multi-Modal AI", "LLM Pipelines", "Cloud Architecture"],
    techStack: ["Next.js", "Python", "Whisper ASR", "LLMs", "FFmpeg", "Cloud Storage"],
    thumbnail:
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797333945/fayvionai/portfolio/omnicast-real-slide-1.webp",
    screenshots: [
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797333945/fayvionai/portfolio/omnicast-real-slide-1.webp",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797333947/fayvionai/portfolio/omnicast-real-slide-2.webp",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797333953/fayvionai/portfolio/omnicast-real-slide-3.webp",
    ],
    slideshowCaptions: [
      "Omnicast Media Showcase — Multi-Modal Pipeline Preview",
      "Audio Waveform & Recording Ingestion Stage",
      "AI Narration & Diarized Synthesis Waveform",
    ],
    pdfUrl: "/docs/portfolio/omnicast-ai-media-engine.pdf",
    challenge:
      "Long-form audio/video files timed out in standard web uploads, and generic LLM summaries erased the speaker's authentic voice.",
    solution:
      "Engineered chunked cloud uploads, async ASR diarization workers, and topic-segmented prompts anchored to the speaker's phrasing.",
    goals: [
      "Compress multi-day post-production into under 8 minutes",
      "Preserve speaker attribution and authentic vocabulary",
      "Deliver ready-to-publish multi-channel drafts in one review UI",
    ],
    process: [
      {
        step: "Chunked Ingestion & ASR",
        description: "Stream large audio/video files to object storage and generate timestamped diarized transcripts.",
      },
      {
        step: "Semantic Chaptering",
        description: "Identify standalone stories, topic shifts, and high-retention hooks automatically.",
      },
      {
        step: "Voice-Preserving Synthesis",
        description: "Draft LinkedIn posts, newsletters, and show notes constrained to the speaker's actual tone.",
      },
    ],
    results: "Under 8m Turnaround | 5x Editorial Output | 94% Voice Fidelity",
    metrics: [
      { label: "Turnaround Time", value: "< 8m" },
      { label: "Editorial Output", value: "5x" },
      { label: "Voice Fidelity", value: "94%" },
    ],
    timeline: "Production",
    featured: true,
  },
  {
    title: "EstateIQ: Real Estate AI Lead & Visit Agent",
    slug: "estateiq-proptech-agent",
    client: "PropTech & Brokerage Teams",
    industry: "Real Estate & PropTech",
    category: "Real Estate & PropTech",
    status: "Active",
    publishStatus: "published",
    order: 3,
    description:
      "24/7 conversational AI agent that qualifies buyer intent, matches property inventory, schedules site visits, and syncs structured notes to CRM.",
    longDescription:
      "Property leads go cold within 30 minutes when agents cannot reply after hours. EstateIQ engages buyers immediately across web and messaging, qualifies budget, locality, and timeline naturally, checks live inventory, and books confirmed site visits directly into the sales calendar.",
    realWorldProblem:
      "Property inquiries arriving after business hours go cold within 30 minutes when agents cannot respond instantly, qualify budget/location, and book site visits.",
    capabilities: [
      "24/7 conversational buyer qualification across web & messaging",
      "Live property inventory matching by budget, BHK & locality",
      "Automated calendar slot booking for physical or virtual tours",
      "Structured CRM lead scoring & instant agent handoff briefs",
    ],
    services: ["Conversational AI", "CRM Integration", "Backend APIs"],
    techStack: ["FastAPI", "Python", "OpenAI", "PostgreSQL", "Calendar API", "CRM Sync"],
    thumbnail:
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332510/fayvionai/portfolio/estateiq-proptech-agent-slide-1.png",
    screenshots: [
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332510/fayvionai/portfolio/estateiq-proptech-agent-slide-1.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332513/fayvionai/portfolio/estateiq-proptech-agent-slide-2.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332515/fayvionai/portfolio/estateiq-proptech-agent-slide-3.png",
    ],
    slideshowCaptions: [
      "EstateIQ Overview — Eliminating After-Hours Lead Leakage",
      "Core Capabilities — Buyer Qualification & Calendar Booking",
      "Architecture & Impact — Sub-3s response & 3.2x visit lift",
    ],
    pdfUrl: "/docs/portfolio/estateiq-proptech-agent.pdf",
    challenge:
      "Sales teams missed high-intent evening and weekend inquiries and spent hours sorting unqualified chat transcripts.",
    solution:
      "Deployed a tool-calling PropTech agent backed by live property inventory, calendar availability, and automatic CRM upsert.",
    goals: [
      "Respond to 100% of after-hours inquiries in under 3 seconds",
      "Qualify budget, locality, and move-in timeline automatically",
      "Book verified site visits straight onto agent calendars",
    ],
    process: [
      {
        step: "Intent & Slot Extraction",
        description: "Capture buyer criteria progressively across natural conversational turns.",
      },
      {
        step: "Inventory & Calendar Routing",
        description: "Match active listings and check real-time slot availability via tool calls.",
      },
      {
        step: "CRM Handoff Brief",
        description: "Push scored lead profiles and visit confirmations directly to the sales pipeline.",
      },
    ],
    results: "< 3s Response Latency | 100% After-Hours Capture | 3.2x Visit Booking Lift",
    metrics: [
      { label: "Response Latency", value: "< 3s" },
      { label: "After-Hours Capture", value: "100%" },
      { label: "Visit Booking Lift", value: "3.2x" },
    ],
    timeline: "Production",
    featured: false,
  },
  {
    title: "Musica: Offline-First Audio & Mobile Architecture",
    slug: "musica-offline-audio",
    client: "Consumer Audio Platform",
    industry: "Mobile & Streaming Audio",
    category: "Mobile & Streaming Audio",
    status: "Active",
    publishStatus: "published",
    order: 4,
    description:
      "Local-first Android and PWA audio architecture featuring Room DB caching, adaptive ring-buffering, and low-battery background playback.",
    longDescription:
      "Mobile listeners frequently pass through dead zones and congested networks. Musica was engineered around a strict local-first architecture where Room / IndexedDB serves as the single source of truth, paired with adaptive track prefetching and battery-conscious background sync.",
    realWorldProblem:
      "Conventional audio apps stutter on flaky cellular networks, lose playback queues offline, and drain battery through aggressive background polling.",
    capabilities: [
      "Local-first Room / IndexedDB single-source-of-truth playback",
      "Adaptive ring-buffering for instant zero-gap track transitions",
      "Offline playlist caching & deterministic background sync",
      "Low-wake-lock audio service engineered for older devices",
    ],
    services: ["Android Engineering", "PWA Development", "Audio Streaming"],
    techStack: ["Kotlin", "Android Room", "SvelteKit PWA", "WorkManager", "ExoPlayer"],
    thumbnail:
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797703522/fayvionai/portfolio/musiqa-app-slide-1.png",
    screenshots: [
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797703522/fayvionai/portfolio/musiqa-app-slide-1.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797703525/fayvionai/portfolio/musiqa-app-slide-2.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797703529/fayvionai/portfolio/musiqa-app-slide-3.png",
    ],
    slideshowCaptions: [
      "Musiqa Online Home & Interactive Search — Real App UI",
      "Now Playing & Vinyl Mode Player — Real App UI",
      "Committed Search & Offline Local Library — Real App UI",
    ],
    liveUrl: "https://github.com/Ahmad10Raza/Musiqa",
    pdfUrl: "/docs/portfolio/musica-offline-audio.pdf",
    challenge:
      "Playback queues lagged when switching tracks on weak connections and background retries drained battery on mid-range phones.",
    solution:
      "Rebuilt the client around local-first Room persistence, bounded chunk prefetching, and battery-aware WorkManager sync.",
    goals: [
      "Eliminate track-transition stutter on 3G/unstable networks",
      "Guarantee 100% offline playlist and queue availability",
      "Reduce background wake-lock battery drain",
    ],
    process: [
      {
        step: "Local-First Persistence",
        description: "Bind UI and queue state directly to reactive local database streams.",
      },
      {
        step: "Adaptive Ring-Buffering",
        description: "Prefetch upcoming audio chunks in bounded windows to avoid radio wake spikes.",
      },
      {
        step: "Deterministic Outbox Sync",
        description: "Flush play history and playlist edits only under healthy network/battery conditions.",
      },
    ],
    results: "Instant Track Switch | 100% Offline Reliability | -38% Battery Overhead",
    metrics: [
      { label: "Track Switch", value: "Instant" },
      { label: "Offline Reliability", value: "100%" },
      { label: "Battery Overhead", value: "-38%" },
    ],
    timeline: "Production",
    featured: false,
  },
  {
    title: "RestroFlow: Smart QR Ordering & Kitchen POS",
    slug: "restroflow-hospitality-pos",
    client: "Hospitality & Multi-Outlet Dining",
    industry: "Hospitality & Restaurant",
    category: "Hospitality & Restaurant",
    status: "Active",
    publishStatus: "published",
    order: 5,
    description:
      "End-to-end restaurant operations platform unifying QR table ordering, live Kitchen Display (KDS) routing, billing, and ingredient stock.",
    longDescription:
      "Busy dining rooms break down when paper tickets, table edits, and inventory live in disconnected tools. RestroFlow connects guest QR ordering directly to station-filtered Kitchen Display screens, split GST billing, and real-time ingredient deduction.",
    realWorldProblem:
      "Peak-hour dining rooms suffer from misheard table orders, delayed kitchen tickets, and disconnected billing/inventory spreadsheets.",
    capabilities: [
      "Contactless QR table ordering with real-time menu availability",
      "Live Kitchen Display System (KDS) routing by prep station",
      "Split billing, GST/tax invoicing & table turnover tracking",
      "Ingredient-level stock deduction & low-stock alerts",
    ],
    services: ["Full-Stack Web", "POS & KDS", "Real-Time Systems"],
    techStack: ["Next.js", "TypeScript", "MongoDB", "WebSockets", "Tailwind CSS"],
    thumbnail:
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332529/fayvionai/portfolio/restroflow-hospitality-pos-slide-1.png",
    screenshots: [
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332529/fayvionai/portfolio/restroflow-hospitality-pos-slide-1.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332531/fayvionai/portfolio/restroflow-hospitality-pos-slide-2.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332534/fayvionai/portfolio/restroflow-hospitality-pos-slide-3.png",
    ],
    slideshowCaptions: [
      "RestroFlow Overview — Eliminating Peak-Hour Order Errors",
      "Core Capabilities — QR Ordering, KDS Routing & Split Billing",
      "Architecture & Impact — 99.4% order accuracy & faster table turns",
    ],
    pdfUrl: "/docs/portfolio/restroflow-hospitality-pos.pdf",
    challenge:
      "Manual order-taking during dinner rushes caused wrong modifiers, slow kitchen handoffs, and end-of-night inventory mismatches.",
    solution:
      "Built a unified QR ordering, station-routed KDS, and automated stock/billing engine with sub-second ticket updates.",
    goals: [
      "Achieve near-zero order modifier errors",
      "Route kitchen tickets to grill, bar, and dessert stations in under 1 second",
      "Automate daily ingredient deduction and tax invoicing",
    ],
    process: [
      {
        step: "Table & Menu Synchronization",
        description: "Guests scan table QR codes showing live item availability and modifiers.",
      },
      {
        step: "Station-Based KDS Routing",
        description: "Split incoming orders automatically to the right kitchen prep screens.",
      },
      {
        step: "Billing & Stock Reconciliation",
        description: "Close tables with split payments while updating ingredient stock in real time.",
      },
    ],
    results: "99.4% Order Accuracy | +28% Table Turnover | < 1s Ticket Latency",
    metrics: [
      { label: "Order Accuracy", value: "99.4%" },
      { label: "Table Turnover", value: "+28%" },
      { label: "Ticket Latency", value: "< 1s" },
    ],
    timeline: "Production",
    featured: false,
  },
  {
    title: "CommerceCore: E-Commerce & Inventory OS",
    slug: "commercecore-ecommerce-suite",
    client: "Retail & D2C Commerce Brands",
    industry: "E-Commerce & Retail",
    category: "E-Commerce & Retail",
    status: "Featured",
    publishStatus: "published",
    order: 6,
    description:
      "High-conversion storefront paired with real-time multi-warehouse SKU reservation, automated GST invoicing, and restock analytics.",
    longDescription:
      "Growing e-commerce teams often outgrow disconnected storefront plugins and manual stock spreadsheets, leading to oversold SKUs and fulfillment delays. CommerceCore unifies an edge-fast Next.js storefront with atomic inventory reservation, order fulfillment workflows, and live margin analytics.",
    realWorldProblem:
      "Growing retail brands struggle with overselling out-of-stock SKUs, slow storefront loads, and manual reconciliation across orders, warehouses, and invoices.",
    capabilities: [
      "Edge-fast product catalog, variant filtering & instant checkout",
      "Real-time multi-warehouse SKU reservation & stock ledger",
      "Automated order fulfillment, returns & GST invoice generation",
      "Live revenue, margin & restock forecasting dashboard",
    ],
    services: ["E-Commerce Engineering", "Inventory SaaS", "Payment Integration"],
    techStack: ["Next.js", "TypeScript", "MongoDB", "Cloudinary", "Stripe / Razorpay"],
    thumbnail:
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332540/fayvionai/portfolio/commercecore-ecommerce-suite-slide-1.png",
    screenshots: [
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332540/fayvionai/portfolio/commercecore-ecommerce-suite-slide-1.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332542/fayvionai/portfolio/commercecore-ecommerce-suite-slide-2.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332545/fayvionai/portfolio/commercecore-ecommerce-suite-slide-3.png",
    ],
    slideshowCaptions: [
      "CommerceCore Overview — Zero-Oversell E-Commerce & Stock OS",
      "Core Capabilities — Atomic SKU Ledger & Automated Fulfillment",
      "Architecture & Impact — 1.4s checkout & 25h/week ops saved",
    ],
    pdfUrl: "/docs/portfolio/commercecore-ecommerce-suite.pdf",
    challenge:
      "Concurrent flash-sale checkouts oversold inventory while operations staff reconciled invoices and warehouse counts manually.",
    solution:
      "Engineered atomic SKU stock reservations, automated order-to-invoice pipelines, and a unified storefront + ops dashboard.",
    goals: [
      "Eliminate overselling during concurrent checkout spikes",
      "Keep storefront and checkout transitions under 1.5 seconds",
      "Automate warehouse stock updates and tax invoice generation",
    ],
    process: [
      {
        step: "Storefront & Variant Engine",
        description: "Deliver CDN-cached product pages with instant attribute and price filtering.",
      },
      {
        step: "Atomic Stock Reservation",
        description: "Lock SKU quantities transactionally during checkout to prevent race conditions.",
      },
      {
        step: "Fulfillment & Margin Analytics",
        description: "Generate dispatch labels, GST invoices, and low-stock reorder alerts automatically.",
      },
    ],
    results: "0% Oversell Incidents | 1.4s Checkout Speed | 25h/week Ops Saved",
    metrics: [
      { label: "Oversell Incidents", value: "0%" },
      { label: "Checkout Speed", value: "1.4s" },
      { label: "Ops Time Saved", value: "25h/wk" },
    ],
    timeline: "Production",
    featured: true,
  },
  {
    title: "Enterprise RPA & AI Automation Suite",
    slug: "enterprise-rpa-automation",
    client: "US-Based Enterprise & RevOps Clients",
    industry: "Enterprise Automation & RPA",
    category: "Enterprise Automation & RPA",
    status: "Active",
    publishStatus: "published",
    order: 7,
    description:
      "Production Robocorp, Python, Power Automate, Docling, and HubSpot CRM automation clearing multi-shift ASN, SAP, and document backlogs.",
    longDescription:
      "Enterprise finance, automotive supply-chain, and RevOps teams lose hundreds of hours to brittle UI bots and manual data entry across SAP, ASN portals, PDFs, and HubSpot. We engineered API-first Robocorp and Python pipelines paired with AI document extraction and dead-letter recovery.",
    realWorldProblem:
      "Enterprise finance, automotive, and RevOps teams waste multiple shifts on repetitive ASN error resolution, SAP coding, contract parsing, and CRM sync.",
    capabilities: [
      "API-first Robocorp & Python bots with UI fallback for legacy ERPs",
      "ASN error recovery, SAP coding & automated AP invoice matching",
      "Docling-powered contract & policy extraction with RAG Q&A",
      "Bidirectional HubSpot deal-stage, invoice & analytics sync",
    ],
    services: ["Intelligent RPA", "Document AI", "CRM Automation"],
    techStack: ["Robocorp", "Python", "Power Automate", "Docling", "HubSpot API"],
    thumbnail:
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332549/fayvionai/portfolio/enterprise-rpa-automation-slide-1.png",
    screenshots: [
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332549/fayvionai/portfolio/enterprise-rpa-automation-slide-1.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332551/fayvionai/portfolio/enterprise-rpa-automation-slide-2.png",
      "https://res.cloudinary.com/u1ujue4e/image/upload/v1797332554/fayvionai/portfolio/enterprise-rpa-automation-slide-3.png",
    ],
    slideshowCaptions: [
      "Enterprise RPA Overview — API-First Bots & Zero Backlogs",
      "Core Capabilities — ASN/SAP, Docling & HubSpot CRM Sync",
      "Architecture & Impact — 80% less bot maintenance & 24/7 SLA",
    ],
    pdfUrl: "/docs/portfolio/enterprise-rpa-automation.pdf",
    challenge:
      "Brittle UI-only bots broke after minor portal updates, leaving multi-shift ASN and invoice backlogs for operations teams.",
    solution:
      "Replaced fragile selectors with API-first Python/Robocorp workers, Pydantic-validated AI document extraction, and idempotent retry queues.",
    goals: [
      "Clear multi-shift ASN and AP invoice backlogs automatically",
      "Reduce bot maintenance overhead after ERP updates",
      "Unify HubSpot deal stages, invoicing, and leadership dashboards",
    ],
    process: [
      {
        step: "Queue & Schema Extraction",
        description: "Parse incoming PDFs, emails, and ERP alerts into validated JSON payloads.",
      },
      {
        step: "API-First + Robocorp Execution",
        description: "Run direct REST/SAP mutations first, falling back to Robocorp only for legacy screens.",
      },
      {
        step: "Audit Trail & Alerting",
        description: "Log every transaction with exception screenshots and instant replay support.",
      },
    ],
    results: "100% Backlog Cleared | -80% Bot Maintenance | 24/7 Processing SLA",
    metrics: [
      { label: "Backlog Cleared", value: "100%" },
      { label: "Bot Maintenance", value: "-80%" },
      { label: "Processing SLA", value: "24/7" },
    ],
    timeline: "Production",
    featured: false,
  },
];
