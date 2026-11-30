"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Tag, Sparkles } from "lucide-react";

export function InsightsSidebar({ popularTags = [] }: { popularTags?: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleTagClick = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("q", tag);
    router.push(`/blog?${params.toString()}`);
  };

  return (
    <aside className="space-y-8 sticky top-32">
      {/* Popular Tags from real articles */}
      {popularTags.length > 0 && (
        <div className="p-6 bg-surface-100 border border-white/10 rounded-2xl">
          <h5 className="text-xs font-mono text-accent-neon uppercase tracking-wider mb-5 flex items-center gap-2">
            <Tag size={14} />
            Topics &amp; Technologies
          </h5>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagClick(tag)}
                className="px-3 py-1.5 border border-white/10 bg-obsidian/70 text-xs text-text-low hover:text-white hover:border-accent-orange/50 transition-all rounded-lg"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Consultation CTA */}
      <div className="p-7 bg-gradient-to-br from-surface-100 to-surface-200 border border-accent-orange/30 rounded-2xl space-y-4">
        <div className="w-10 h-10 rounded-xl bg-accent-orange/15 border border-accent-orange/30 flex items-center justify-center text-accent-orange">
          <Sparkles size={18} />
        </div>
        <h4 className="text-xl font-display font-semibold text-white tracking-tight">
          Building an AI, RPA, or SaaS System?
        </h4>
        <p className="text-sm text-text-low leading-relaxed">
          Talk with our engineering team about architecture, automation ROI, or custom product delivery.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover text-white text-sm font-medium transition-colors"
        >
          Book a Consultation
          <ArrowRight size={15} />
        </Link>
      </div>
    </aside>
  );
}
