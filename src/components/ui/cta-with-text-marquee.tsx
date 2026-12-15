"use client";

import { cn } from "@/lib/utils";
import { ReactNode, useEffect, useRef } from "react";
import { Button } from "./Button";

interface VerticalMarqueeProps {
  children: ReactNode;
  pauseOnHover?: boolean;
  reverse?: boolean;
  className?: string;
  speed?: number;
  onItemsRef?: (items: HTMLElement[]) => void;
}

function VerticalMarquee({
  children,
  pauseOnHover = false,
  reverse = false,
  className,
  speed = 30,
  onItemsRef,
}: VerticalMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (onItemsRef && containerRef.current) {
      const items = Array.from(containerRef.current.querySelectorAll('.marquee-item')) as HTMLElement[];
      onItemsRef(items);
    }
  }, [onItemsRef]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "group flex flex-col overflow-hidden",
        className
      )}
      style={
        {
          "--duration": `${speed}s`,
        } as React.CSSProperties
      }
    >
      <div
        className={cn(
          "flex shrink-0 flex-col animate-marquee-vertical",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
      >
        {children}
      </div>
      <div
        className={cn(
          "flex shrink-0 flex-col animate-marquee-vertical",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
}

const marqueeItems = [
  "Custom ERPs",
  "RPA Automation",
  "AI Agents",
  "Cloud Infrastructure",
  "Enterprise Software",
  "Computer Vision",
  "Legacy Modernization",
  "Data Pipelines",
];

export function CTAWithVerticalMarquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marqueeContainer = marqueeRef.current;

    if (!marqueeContainer) return;

    const updateOpacity = () => {
      const items = marqueeContainer.querySelectorAll('.marquee-item');
      const containerRect = marqueeContainer.getBoundingClientRect();
      const centerY = containerRect.top + containerRect.height / 2;

      items.forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        const itemCenterY = itemRect.top + itemRect.height / 2;
        const distance = Math.abs(centerY - itemCenterY);
        const maxDistance = containerRect.height / 2;
        const normalizedDistance = Math.min(distance / maxDistance, 1);
        // Reduce opacity for items further from the center
        const opacity = 1 - normalizedDistance * 0.85;
        (item as HTMLElement).style.opacity = Math.max(opacity, 0.1).toString();
      });
    };

    const animationFrame = () => {
      updateOpacity();
      requestAnimationFrame(animationFrame);
    };

    const frame = requestAnimationFrame(animationFrame);

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="w-full bg-obsidian text-text-high flex items-center justify-center px-4 md:px-8 py-12 md:py-24 overflow-hidden border-t border-border-dim relative">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent-orange/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 -translate-x-1/2" />
      
      <div className="w-full max-w-[1400px] animate-fade-in-up">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Content */}
          <div className="space-y-8 max-w-xl z-10">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium leading-tight tracking-tight text-text-high animate-fade-in-up [animation-delay:200ms]">
              Let&apos;s Build the <span className="text-gradient-orange">Inconceivable.</span>
            </h2>
            <p className="text-body-lg text-text-low leading-relaxed animate-fade-in-up [animation-delay:400ms]">
              We are engineers without limits. Partner with us to architect your next enterprise product and automate the impossible.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up [animation-delay:600ms]">
              <Button size="lg" href="/contact" className="group/btn relative overflow-hidden">
                <span className="relative z-10 flex items-center">
                  Start Engineering
                  <span className="ml-2 w-2 h-4 bg-accent-orange animate-pulse opacity-0 group-hover/btn:opacity-100" />
                </span>
              </Button>
            </div>
          </div>

          {/* Right Marquee */}
          <div ref={marqueeRef} className="relative h-[500px] lg:h-[600px] flex items-center justify-center animate-fade-in-up [animation-delay:400ms]">
            <div className="relative w-full h-full">
              <VerticalMarquee speed={30} className="h-full items-end lg:items-start text-right lg:text-left">
                {marqueeItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-medium tracking-tight py-6 marquee-item text-text-low transition-colors duration-300 hover:text-accent-orange cursor-default"
                  >
                    {item}
                  </div>
                ))}
              </VerticalMarquee>
              
              {/* Top vignette */}
              <div className="pointer-events-none absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-obsidian via-obsidian/80 to-transparent z-10"></div>
              
              {/* Bottom vignette */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent z-10"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
