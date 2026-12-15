import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/constants/site";
import { SERVICES } from "@/constants/services";
import { PORTFOLIO_PROJECTS } from "@/constants/portfolio";
import connectDB from "@/lib/mongodb";
import Blog from "@/models/Blog";
import PortfolioProject from "@/models/PortfolioProject";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now },
    { url: `${baseUrl}/about`, lastModified: now },
    { url: `${baseUrl}/services`, lastModified: now },
    { url: `${baseUrl}/portfolio`, lastModified: now },
    { url: `${baseUrl}/blog`, lastModified: now },
    { url: `${baseUrl}/reviews`, lastModified: now },
    { url: `${baseUrl}/contact`, lastModified: now },
    { url: `${baseUrl}/careers`, lastModified: now },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: now,
  }));

  let portfolioRoutes: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.map((p) => ({
    url: `${baseUrl}/portfolio/${p.slug}`,
    lastModified: now,
  }));

  let blogRoutes: MetadataRoute.Sitemap = [];

  try {
    await connectDB();

    const [posts, dbProjects] = await Promise.all([
      Blog.find({ status: "published" }).select("slug updatedAt publishedAt").lean(),
      PortfolioProject.find({ publishStatus: "published" }).select("slug updatedAt").lean(),
    ]);

    blogRoutes = posts.map((post: { slug: string; updatedAt?: Date; publishedAt?: Date }) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt || now,
    }));

    if (dbProjects.length > 0) {
      portfolioRoutes = dbProjects.map((proj: { slug: string; updatedAt?: Date }) => ({
        url: `${baseUrl}/portfolio/${proj.slug}`,
        lastModified: proj.updatedAt || now,
      }));
    }
  } catch {
    // Fallback gracefully if DB is unavailable at build time
  }

  return [...staticRoutes, ...serviceRoutes, ...portfolioRoutes, ...blogRoutes];
}
