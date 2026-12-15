// components/ui/sparks-carousel.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SparkItem {
  id: string | number;
  imageSrc: string;
  title: string;
  count: number;
  countLabel: string;
  href?: string;
  badge?: string;
}

export interface SparksCarouselProps {
  title: React.ReactNode;
  subtitle: string;
  items: SparkItem[];
  titleHref?: string;
  headerActions?: React.ReactNode;
  /** Pixels per second for continuous infinite loop (default: 52) */
  speedPxPerSec?: number;
}

export const SparksCarousel = React.forwardRef<
  HTMLDivElement,
  SparksCarouselProps
>(({ title, subtitle, items, titleHref, headerActions, speedPxPerSec = 52 }, ref) => {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const offsetRef = React.useRef(0);
  const isPausedRef = React.useRef(false);

  // Duplicate items for seamless infinite loop regardless of item count (6, 10, 20+)
  const loopItems = React.useMemo(() => {
    if (items.length === 0) return [];

    return [...items, ...items];
  }, [items]);

  const applyTransform = React.useCallback((nextOffset: number) => {
    const track = trackRef.current;

    if (!track) return;
    const halfWidth = track.scrollWidth / 2;

    if (halfWidth <= 0) return;
    const normalized = ((nextOffset % halfWidth) + halfWidth) % halfWidth;
    offsetRef.current = normalized;
    track.style.transform = `translate3d(-${normalized.toFixed(2)}px, 0, 0)`;
  }, []);

  const scroll = React.useCallback(
    (direction: "left" | "right") => {
      const viewport = viewportRef.current;
      const step = Math.max(360, (viewport?.clientWidth || 720) * 0.55);
      const delta = direction === "left" ? -step : step;
      applyTransform(offsetRef.current + delta);
    },
    [applyTransform]
  );

  // Reset position when filter/items change
  React.useEffect(() => {
    offsetRef.current = 0;

    if (trackRef.current) {
      trackRef.current.style.transform = "translate3d(0px, 0, 0)";
    }
  }, [items]);

  // Sub-pixel GPU-accelerated continuous marquee loop
  React.useEffect(() => {
    if (items.length <= 1) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!isPausedRef.current && trackRef.current && viewportRef.current) {
        const halfWidth = trackRef.current.scrollWidth / 2;

        if (halfWidth > 0 && trackRef.current.scrollWidth > viewportRef.current.clientWidth) {
          applyTransform(offsetRef.current + speedPxPerSec * dt);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [items.length, speedPxPerSec, applyTransform]);

  return (
    <section
      ref={ref}
      className="w-full py-16 bg-obsidian relative overflow-hidden"
      aria-labelledby="sparks-title"
    >
      <div className="w-full px-4 md:px-8 mx-auto">
        {/* Header Section */}
        <div className="mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            {titleHref ? (
              <Link href={titleHref} className="group inline-flex items-center">
                <h2 id="sparks-title" className="text-h2 font-display font-medium text-text-high tracking-tight">
                  {title}
                </h2>
                <ChevronRight className="ml-4 h-8 w-8 transition-transform group-hover:translate-x-2 text-accent-orange" />
              </Link>
            ) : (
              <div className="group inline-flex items-center">
                <h2 id="sparks-title" className="text-h2 font-display font-medium text-text-high tracking-tight">
                  {title}
                </h2>
                <ChevronRight className="ml-4 h-8 w-8 transition-transform group-hover:translate-x-2 text-accent-orange" />
              </div>
            )}
            <p className="mt-4 text-body-lg text-text-low">{subtitle}</p>
          </div>
          {headerActions && <div className="flex flex-wrap items-center gap-3">{headerActions}</div>}
        </div>

        {/* Continuous Infinite Carousel */}
        <div className="relative">
          <div ref={viewportRef} className="w-full overflow-hidden py-8 px-2">
            <div
              ref={trackRef}
              className="flex gap-6 w-max will-change-transform"
            >
              {loopItems.map((item, index) => {
                const cardContent = (
                  <div className="overflow-hidden glass-card relative h-full flex flex-col rounded-2xl border border-border-dim transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:-translate-y-2 group-hover:border-accent-orange/70 group-hover:shadow-[0_22px_55px_rgba(40,123,255,0.25)]">
                    <div className="relative overflow-hidden aspect-video">
                      <img
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        src={item.imageSrc}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent opacity-85" />
                      {item.badge && (
                        <span className="absolute top-3 left-3 z-10 inline-flex items-center rounded-full border border-border-dim bg-obsidian/80 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-accent-neon">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-6 md:p-7 flex-1 flex flex-col justify-between relative z-10 -mt-10">
                      <h3 className="text-lg md:text-xl font-display font-semibold leading-snug text-text-high group-hover:text-accent-orange transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <div className="mt-6 flex justify-between items-end">
                        <div>
                          <p className="text-2xl md:text-3xl font-display font-bold text-text-high">{item.count}</p>
                          <p className="text-[11px] font-mono font-medium uppercase tracking-widest text-text-low mt-1">
                            {item.countLabel}
                          </p>
                        </div>

                        <div className="h-[2px] w-0 bg-accent-orange group-hover:w-12 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                );

                return (
                  <div
                    key={`${item.id}-${index}`}
                    onMouseEnter={() => {
                      isPausedRef.current = true;
                    }}
                    onMouseLeave={() => {
                      isPausedRef.current = false;
                    }}
                    onTouchStart={() => {
                      isPausedRef.current = true;
                    }}
                    onTouchEnd={() => {
                      isPausedRef.current = false;
                    }}
                    className="group w-[85vw] sm:w-[320px] md:w-[380px] flex-shrink-0 hover:z-20 relative"
                  >
                    {item.href ? (
                      <Link href={item.href} className="block h-full">
                        {cardContent}
                      </Link>
                    ) : (
                      cardContent
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Manual Navigation Buttons */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => scroll("left")}
                className={cn(
                  "absolute left-0 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-obsidian/85 border border-border-dim text-text-high shadow-xl backdrop-blur-md transition-all hover:bg-surface-200 hover:text-accent-orange hover:border-accent-orange/50 -ml-2 md:-ml-4 cursor-pointer"
                )}
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                className={cn(
                  "absolute right-0 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-obsidian/85 border border-border-dim text-text-high shadow-xl backdrop-blur-md transition-all hover:bg-surface-200 hover:text-accent-orange hover:border-accent-orange/50 -mr-2 md:-mr-4 cursor-pointer"
                )}
                aria-label="Scroll right"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
});

SparksCarousel.displayName = "SparksCarousel";
