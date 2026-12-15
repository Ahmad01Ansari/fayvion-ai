"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Flame, Sparkles, TrendingUp } from "lucide-react";
import { SparksCarousel, type SparkItem } from "@/components/ui/sparks-carousel";

export interface HomeBlogSummary {
  _id: string;
  title: string;
  slug: string;
  coverImage: string;
  category: string;
  readTime?: number;
  views?: number;
  isFeatured?: boolean;
  publishedAt?: string;
  createdAt?: string;
}

type BlogFilterMode = "all" | "trending" | "most-viewed" | "latest";

const FILTER_TABS: { id: BlogFilterMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "trending", label: "Top Trending", icon: Flame },
  { id: "most-viewed", label: "Most Viewed", icon: TrendingUp },
  { id: "latest", label: "Latest", icon: Clock },
];

export function BlogSection({ blogs = [] }: { blogs?: HomeBlogSummary[] }) {
  const [mode, setMode] = useState<BlogFilterMode>("all");

  const items: SparkItem[] = useMemo(() => {
    const sorted = [...blogs];

    if (mode === "trending") {
      sorted.sort((a, b) => {
        const scoreA = (a.isFeatured ? 1000 : 0) + (a.views || 0);
        const scoreB = (b.isFeatured ? 1000 : 0) + (b.views || 0);

        return scoreB - scoreA;
      });
    } else if (mode === "most-viewed") {
      sorted.sort((a, b) => (b.views || 0) - (a.views || 0));
    } else if (mode === "latest") {
      sorted.sort(
        (a, b) =>
          new Date(b.publishedAt || b.createdAt || 0).getTime() -
          new Date(a.publishedAt || a.createdAt || 0).getTime()
      );
    } else {
      // "all": featured first, then newest
      sorted.sort((a, b) => {
        if (Boolean(a.isFeatured) !== Boolean(b.isFeatured)) {
          return a.isFeatured ? -1 : 1;
        }

        return (
          new Date(b.publishedAt || b.createdAt || 0).getTime() -
          new Date(a.publishedAt || a.createdAt || 0).getTime()
        );
      });
    }

    return sorted.map((blog) => ({
      id: blog._id,
      imageSrc: blog.coverImage,
      title: blog.title,
      badge: blog.category,
      href: `/blog/${blog.slug}`,
      count: mode === "most-viewed" ? blog.views || 0 : blog.readTime || 6,
      countLabel: mode === "most-viewed" ? "VIEWS" : "MIN READ",
    }));
  }, [blogs, mode]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="w-full border-t border-border-dim bg-obsidian">
      <SparksCarousel
        title={
          <>
            <span className="text-accent-orange opacity-50 mr-2">{"//"}</span>
            Engineering Blog.
          </>
        }
        titleHref="/blog"
        subtitle="Explore top trending, most viewed, and latest engineering deep dives from our live knowledge base."
        items={items}
        speedPxPerSec={45}
        headerActions={
          <>
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = mode === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                      active
                        ? "bg-accent-orange text-white border-accent-orange shadow-[0_0_20px_rgba(40,123,255,0.25)]"
                        : "bg-surface-100/70 text-text-low border-border-dim hover:border-border-glow hover:text-text-high"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border border-border-dim text-text-high hover:border-accent-orange hover:text-accent-orange transition-colors"
            >
              <span>All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </>
        }
      />
    </div>
  );
}
