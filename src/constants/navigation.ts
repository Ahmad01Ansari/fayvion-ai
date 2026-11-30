import type { NavItem } from "@/types";

export const SERVICE_NAV_CHILDREN = [
  { label: "AI & Intelligent Systems", href: "/services/ai-intelligent-systems" },
  { label: "Intelligent Automation (RPA)", href: "/services/intelligent-automation" },
  { label: "Full-Stack Web & SaaS", href: "/services/website-design" },
  { label: "Android & Mobile Apps", href: "/services/mobile-engineering" },
  { label: "Custom Enterprise & ERP", href: "/services/product-enterprise-engineering" },
  { label: "Cloud, Data & Migration", href: "/services/cloud-infrastructure" },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/#services",
    children: SERVICE_NAV_CHILDREN,
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_LINKS = {
  services: SERVICE_NAV_CHILDREN,
  company: [
    { label: "About Us", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  industries: [
    { label: "Education", href: "/#industries" },
    { label: "Healthcare", href: "/#industries" },
    { label: "Finance", href: "/#industries" },
    { label: "Retail & E-commerce", href: "/#industries" },
    { label: "Startups & SaaS", href: "/#industries" },
  ],
} as const;
