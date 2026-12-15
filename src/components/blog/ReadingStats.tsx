"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    if (value <= 0) {
      setCount(0);

      return;
    }

    let start = 0;
    const end = value;
    const duration = 900;
    const increment = Math.max(1, end / (duration / 16));

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span
      ref={ref}
      className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter"
    >
      {count}
      {suffix}
    </span>
  );
}

export function ReadingStats({
  totalArticles,
  totalViews,
  categoriesCount,
  avgReadTimeMinutes,
}: {
  totalArticles: number;
  totalViews: number;
  categoriesCount: number;
  avgReadTimeMinutes: number;
}) {
  const stats: StatItem[] = [
    { label: "Published Articles", value: totalArticles },
    { label: "Total Reads", value: totalViews },
    { label: "Engineering Topics", value: categoriesCount },
    { label: "Avg. Read Time", value: avgReadTimeMinutes, suffix: " min" },
  ];

  return (
    <section className="py-24 border-y border-white/5 bg-surface-100/30 overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex flex-col items-center"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <div className="mt-3 px-4 py-1.5 bg-accent-orange/10 border border-accent-orange/20 rounded-full">
                <span className="text-[11px] font-mono text-accent-neon uppercase tracking-wider font-semibold">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
