import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { IndustryBento } from "@/components/sections/IndustryBento";
import { TestimonialSpotlight } from "@/components/sections/TestimonialSpotlight";
import { FAQSection } from "@/components/sections/FAQSection";
import { BlogSection, type HomeBlogSummary } from "@/components/sections/BlogSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/constants/site";
import { getBlogs } from "@/app/actions/blog";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const { data: rawBlogs = [] } = await getBlogs({
    filter: { status: "published" },
    sort: { publishedAt: -1, createdAt: -1 },
  });

  const blogs: HomeBlogSummary[] = (rawBlogs || []).map((b: any) => ({
    _id: String(b._id),
    title: String(b.title || ""),
    slug: String(b.slug || ""),
    coverImage: String(b.coverImage || ""),
    category: String(b.category || "Engineering"),
    readTime: Number.isFinite(b.readTime) ? b.readTime : 6,
    views: Number.isFinite(b.views) ? b.views : 0,
    isFeatured: Boolean(b.isFeatured),
    publishedAt: b.publishedAt ? String(b.publishedAt) : undefined,
    createdAt: b.createdAt ? String(b.createdAt) : undefined,
  }));

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": SITE_CONFIG.name,
    "alternateName": ["FayvionAI", "FAYVION AI"],
    "url": SITE_CONFIG.url,
    "logo": `${SITE_CONFIG.url}/images/og/default.png`,
    "areaServed": ["Worldwide", "India", "United States", "United Kingdom", "United Arab Emirates"],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "New Delhi",
      "addressCountry": "IN",
    },
    "knowsAbout": [
      "RPA Solution Provider",
      "AI Automation",
      "Robocorp",
      "Python Automation",
      "Power Automate",
      "Production RAG Pipelines",
      "Full-Stack Next.js SaaS",
      "E-Commerce & Inventory Systems",
      "Offline-First Android Apps",
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": SITE_CONFIG.phone,
      "contactType": "customer service"
    },
    "sameAs": [
      SITE_CONFIG.social.linkedIn,
      SITE_CONFIG.social.twitter,
      SITE_CONFIG.social.github
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": SITE_CONFIG.name,
    "url": SITE_CONFIG.url,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${SITE_CONFIG.url}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <HeroSection />
      <ServiceGrid />
      <IndustryBento />
      <TestimonialSpotlight />
      <FAQSection />
      <BlogSection blogs={blogs} />
      <CTABanner />
    </>
  );
}
