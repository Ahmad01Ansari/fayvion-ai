import { TestimonialItem } from "@/components/ui/testimonials-columns-1";

export type ReviewCategory = "AI & Agents" | "RPA & Automation" | "Full-Stack & Apps";

export interface CustomerReview extends TestimonialItem {
  id: string;
  category: ReviewCategory;
  stack: string[];
  outcome: string;
  location: string;
  rating: number;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "jobpilot",
    project: "JobPilot",
    category: "AI & Agents",
    text: "Our team needed an automated job-matching and application tracker that didn't break on messy portal layouts. JobPilot cut manual follow-ups down to minutes a day and gave our candidates a clean pipeline from day one.",
    name: "Rohan Deshmukh",
    role: "Product Lead · SaaS & Career Tech",
    location: "Bengaluru, India",
    stack: ["Next.js", "Python", "AI Matching"],
    outcome: "Automated candidate tracking & portal workflows",
    rating: 5,
  },
  {
    id: "musica",
    project: "Musica",
    category: "Full-Stack & Apps",
    text: "Playback speed, offline caching, and queue sync were all struggling in our earlier build. The rebuilt Musica architecture made audio transitions instant and kept battery usage low even on older Android devices.",
    name: "Ananya Iyer",
    role: "Engineering Manager · Consumer Media",
    location: "Chennai, India",
    stack: ["Android", "Streaming Audio", "Offline Cache"],
    outcome: "Instant playback transitions & lower battery drain",
    rating: 5,
  },
  {
    id: "estateiq",
    project: "EstateIQ",
    category: "AI & Agents",
    text: "Property leads were slipping through because agents couldn't reply fast enough after hours. EstateIQ now qualifies buyer intent, schedules site visits, and logs structured notes directly into our backend.",
    name: "Vikramaditya Nair",
    role: "Operations Director · PropTech",
    location: "Mumbai, India",
    stack: ["Conversational AI", "Lead Qualification", "CRM Sync"],
    outcome: "24/7 buyer qualification & automated visit booking",
    rating: 5,
  },
  {
    id: "omnicast-ai",
    project: "Omnicast AI",
    category: "AI & Agents",
    text: "Turning hour-long recordings into clips, summaries, and social drafts used to take our editors half a week. Omnicast AI automated the whole repurposing flow while keeping the speaker's actual tone intact.",
    name: "Priya Kulkarni",
    role: "Head of Content · Digital Studio",
    location: "Pune, India",
    stack: ["LLM Pipelines", "Audio Processing", "Content Engine"],
    outcome: "Cut multi-day editing cycles down to minutes",
    rating: 5,
  },
  {
    id: "hubspot-crm",
    project: "HubSpot & CRM Automation",
    category: "RPA & Automation",
    text: "Our HubSpot deal stages, invoice triggers, and sales dashboards were out of sync across three spreadsheets. The Python and API automation tied them together cleanly so leadership finally trusts the pipeline numbers.",
    name: "Siddharth Verma",
    role: "RevOps Lead · B2B Services",
    location: "Gurugram, India",
    stack: ["HubSpot API", "Python", "Sales Analytics"],
    outcome: "Unified deal stages, invoicing & live reporting",
    rating: 5,
  },
  {
    id: "enterprise-rpa",
    project: "Enterprise RPA & AI",
    category: "RPA & Automation",
    text: "For a US-based automotive enterprise, we needed reliable ASN error handling, SAP coding, and document parsing. Using Robocorp, Python, and Power Automate, their bots cleared backlogs that used to take two shifts manually.",
    name: "Meera Krishnan",
    role: "Automation Architect · US-Based Enterprise Client",
    location: "Hyderabad, India",
    stack: ["Robocorp", "Python", "Power Automate", "Docling"],
    outcome: "Zero-backlog ASN, SAP & contract document automation",
    rating: 5,
  },
];
