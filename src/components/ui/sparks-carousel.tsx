// components/ui/sparks-carousel.tsx
"use client";

import * as React from "react";
import { motion, useAnimation } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SparkItem {
  id: string | number;
  imageSrc: string;
  title: string;
  count: number;
  countLabel: string;
}

export interface SparksCarouselProps {
  title: React.ReactNode;
  subtitle: string;
  items: SparkItem[];
}

export const SparksCarousel = React.forwardRef<
  HTMLDivElement,
  SparksCarouselProps
>(({ title, subtitle, items }, ref) => {
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [isAtStart, setIsAtStart] = React.useState(true);
  const [isAtEnd, setIsAtEnd] = React.useState(false);

  // Function to scroll the carousel
  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      const scrollAmount = clientWidth * 0.8; // Scroll by 80% of the visible width
      const newScrollLeft =
        direction === "left"
          ? scrollLeft - scrollAmount
          : scrollLeft + scrollAmount;

      carouselRef.current.scrollTo({ left: newScrollLeft, behavior: "smooth" });
    }
  };
  
  // Effect to check scroll position and update button states
  React.useEffect(() => {
    const checkScrollPosition = () => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        setIsAtStart(scrollLeft < 10);
        setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 10);
      }
    };

    const currentRef = carouselRef.current;
    if (currentRef) {
        // Initial check
        checkScrollPosition();
        currentRef.addEventListener("scroll", checkScrollPosition);
    }
    
    // Check again on window resize
    window.addEventListener("resize", checkScrollPosition);

    return () => {
      if (currentRef) {
        currentRef.removeEventListener("scroll", checkScrollPosition);
      }
      window.removeEventListener("resize", checkScrollPosition);
    };
  }, [items]);

  return (
    <section ref={ref} className="w-full py-16 bg-obsidian relative overflow-hidden" aria-labelledby="sparks-title">
      <div className="w-full px-4 md:px-8 mx-auto">
        {/* Header Section */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <div className="group inline-flex items-center">
              <h2 id="sparks-title" className="text-h2 font-display font-medium text-text-high tracking-tight">
                {title}
              </h2>
              <ChevronRight className="ml-4 h-8 w-8 transition-transform group-hover:translate-x-2 text-accent-orange" />
            </div>
            <p className="mt-4 text-body-lg text-text-low">{subtitle}</p>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="relative">
          <div
            ref={carouselRef}
            className="flex w-full space-x-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory"
          >
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                className="group w-[85vw] sm:w-[320px] md:w-[400px] flex-shrink-0 snap-start"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="overflow-hidden glass-card transition-colors hover:border-accent-orange/50 relative h-full flex flex-col">
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      src={item.imageSrc}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian to-transparent opacity-80" />
                  </div>
                  <div className="p-6 md:p-8 flex-1 flex flex-col justify-between relative z-10 -mt-12">
                    <h3 className="text-xl md:text-2xl font-display font-semibold leading-snug text-text-high group-hover:text-accent-orange transition-colors">
                      {item.title}
                    </h3>
                    <div className="mt-8 flex justify-between items-end">
                      <div>
                        <p className="text-3xl font-display font-bold text-text-high">{item.count}</p>
                        <p className="text-xs font-mono font-medium uppercase tracking-widest text-text-low mt-1">
                          {item.countLabel}
                        </p>
                      </div>
                      
                      {/* One line circle animation equivalent (simple bottom bar on hover) */}
                      <div className="h-[2px] w-0 bg-accent-orange group-hover:w-12 transition-all duration-300"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Buttons */}
          {!isAtStart && (
            <button
              onClick={() => scroll("left")}
              className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-obsidian/80 border border-border-dim text-text-high shadow-xl backdrop-blur-md transition-all hover:bg-surface-200 hover:text-accent-orange hover:border-accent-orange/50 disabled:opacity-0 -ml-4"
              )}
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}
          {!isAtEnd && (
            <button
              onClick={() => scroll("right")}
              className={cn(
                "absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-obsidian/80 border border-border-dim text-text-high shadow-xl backdrop-blur-md transition-all hover:bg-surface-200 hover:text-accent-orange hover:border-accent-orange/50 disabled:opacity-0 -mr-4"
              )}
              aria-label="Scroll right"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
});

SparksCarousel.displayName = "SparksCarousel";
