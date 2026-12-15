"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const DEFAULT_TOPICS = ["AI Agents", "RPA", "Next.js", "Kotlin", "RAG"];

export function InsightsHero({ topics = DEFAULT_TOPICS }: { topics?: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get("q") || "");

  const handleSearch = (val: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (val) params.set("q", val);
    else params.delete("q");
    router.push(`/blog?${params.toString()}`);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchValue);
  };

  const chipTopics = topics.length > 0 ? topics.slice(0, 5) : DEFAULT_TOPICS;

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-obsidian">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(40,123,255,0.15)_0%,transparent_50%)]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono text-accent-neon uppercase tracking-[0.25em] mb-5 block">
              FAYVION AI Journal
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-medium text-white tracking-tight leading-[1.02] mb-6">
              Engineering <span className="text-accent-orange italic">Insights.</span>
            </h1>
            <p className="text-text-low text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
              Practical architecture guides, production AI &amp; RPA playbooks, and real-world engineering case studies from our team.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <form onSubmit={onSubmit} className="relative group max-w-xl">
              <Search
                className="absolute left-5 top-1/2 -translate-y-1/2 text-text-low group-focus-within:text-accent-orange transition-colors"
                size={18}
              />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search articles, technologies, or topics..."
                className="w-full bg-surface-100/70 backdrop-blur-xl border border-white/10 pl-13 pr-28 py-4 text-sm text-white focus:outline-none focus:border-accent-orange/60 transition-all placeholder:text-text-low/50 rounded-full"
              />
              <button
                type="submit"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-accent-orange hover:bg-accent-orange-hover text-white px-5 py-2 rounded-full text-xs font-medium transition-colors"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-mono text-text-low mr-1">Popular topics:</span>
              {chipTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => {
                    setSearchValue(topic);
                    handleSearch(topic);
                  }}
                  className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-text-low hover:text-white hover:border-accent-orange/50 transition-all"
                >
                  {topic}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
