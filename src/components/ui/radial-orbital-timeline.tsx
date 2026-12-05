"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowRight, Link as LinkIcon, Zap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
}

export function RadialOrbitalTimeline({ timelineData }: RadialOrbitalTimelineProps) {
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({});
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const toggleItem = (id: number) => {
    setExpandedItems((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((key) => {
        if (parseInt(key) !== id) {
          newState[parseInt(key)] = false;
        }
      });

      newState[id] = !prev[id];

      if (!prev[id]) {
        setActiveNodeId(id);
        setAutoRotate(false);

        const relatedItems = getRelatedItems(id);
        const newPulseEffect: Record<number, boolean> = {};
        relatedItems.forEach((relId) => {
          newPulseEffect[relId] = true;
        });
        setPulseEffect(newPulseEffect);

        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
      }

      return newState;
    });
  };

  useEffect(() => {
    let rotationTimer: NodeJS.Timeout;

    if (autoRotate) {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => {
          const newAngle = (prev + 0.3) % 360;
          return Number(newAngle.toFixed(3));
        });
      }, 50);
    }

    return () => {
      if (rotationTimer) clearInterval(rotationTimer);
    };
  }, [autoRotate]);

  const centerViewOnNode = (nodeId: number) => {
    if (!nodeRefs.current[nodeId]) return;

    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;

    setRotationAngle(270 - targetAngle);
  };

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const calculateNodePosition = (index: number, total: number) => {
    if (!mounted) {
      return { x: 0, y: 0, angle: 0, zIndex: 100, opacity: 0.7 };
    }
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = 220; // Slightly larger radius for better spacing
    const radian = (angle * Math.PI) / 180;

    const x = Math.round(radius * Math.cos(radian) * 100) / 100;
    const y = Math.round(radius * Math.sin(radian) * 100) / 100;

    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Number(Math.max(0.4, Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2))).toFixed(2));

    return { x, y, angle, zIndex, opacity };
  };

  const getRelatedItems = (itemId: number): number[] => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds : [];
  };

  const isRelatedToActive = (itemId: number): boolean => {
    if (!activeNodeId) return false;
    const relatedItems = getRelatedItems(activeNodeId);
    return relatedItems.includes(itemId);
  };

  const getStatusLabel = (status: TimelineItem["status"]) => {
    switch (status) {
      case "completed": return "PHASE 1"; // Used as phase labels instead of status
      case "in-progress": return "PHASE 2";
      case "pending": return "PHASE 3";
      default: return "PHASE X";
    }
  };

  const NODE_COLORS = [
    { border: "border-2 border-blue-400", bg: "bg-blue-500", text: "text-blue-400", hex: "59,130,246" },
    { border: "border-2 border-purple-400", bg: "bg-purple-500", text: "text-purple-400", hex: "168,85,247" },
    { border: "border-2 border-emerald-400", bg: "bg-emerald-500", text: "text-emerald-400", hex: "16,185,129" },
    { border: "border-2 border-amber-400", bg: "bg-amber-500", text: "text-amber-400", hex: "245,158,11" },
    { border: "border-2 border-pink-400", bg: "bg-pink-500", text: "text-pink-400", hex: "236,72,153" },
    { border: "border-2 border-cyan-400", bg: "bg-cyan-500", text: "text-cyan-400", hex: "6,182,212" },
    { border: "border-2 border-rose-400", bg: "bg-rose-500", text: "text-rose-400", hex: "244,63,94" },
  ];

  return (
    <div
      className="w-full min-h-[600px] md:min-h-[800px] flex flex-col items-center justify-center bg-transparent overflow-visible relative"
      ref={containerRef}
      onClick={handleContainerClick}
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-orange/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="relative w-full max-w-4xl h-full flex items-center justify-center min-h-[600px]">
        <div
          className="absolute w-full h-full flex items-center justify-center transition-transform duration-1000 ease-out"
          ref={orbitRef}
          style={{ perspective: "1000px" }}
        >
          {/* Dark blocking pad behind the entire circle to hide background dots */}
          <div className="absolute w-[600px] h-[600px] rounded-full bg-obsidian/95 backdrop-blur-3xl border border-border-dim/20 shadow-[0_0_100px_rgba(0,0,0,0.9)] z-0" />

          {/* Core Energy Center */}
          <div className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-accent-orange via-accent-orange-hover to-accent-neon animate-pulse flex items-center justify-center z-10 shadow-[0_0_50px_rgba(40,123,255,0.4)]">
            <div className="absolute w-24 h-24 rounded-full border border-accent-orange/30 animate-ping opacity-70" />
            <div className="absolute w-32 h-32 rounded-full border border-accent-orange/20 animate-ping opacity-50" style={{ animationDelay: "0.5s" }} />
            <div className="w-10 h-10 rounded-full bg-obsidian/90 backdrop-blur-md flex items-center justify-center border border-accent-orange/50">
              <Zap size={18} className="text-accent-orange" />
            </div>
          </div>

          {/* Orbital Rings */}
          <div className="absolute w-[440px] h-[440px] rounded-full border border-border-glow/30 border-dashed z-0" style={{ animation: 'spin 60s linear infinite' }} />
          <div className="absolute w-[440px] h-[440px] rounded-full border border-border-dim opacity-50 z-0" />

          {/* Nodes */}
          {timelineData.map((item, index) => {
            const position = calculateNodePosition(index, timelineData.length);
            const isExpanded = expandedItems[item.id];
            const isRelated = isRelatedToActive(item.id);
            const isPulsing = pulseEffect[item.id];
            const Icon = item.icon;
            const colorData = NODE_COLORS[index % NODE_COLORS.length];

            const nodeStyle = {
              transform: `translate(${position.x}px, ${position.y}px)`,
              zIndex: isExpanded ? 200 : position.zIndex + 10,
              opacity: isExpanded ? 1 : position.opacity,
            };

            return (
              <div
                key={item.id}
                ref={(el) => { nodeRefs.current[item.id] = el; }}
                className="absolute transition-all duration-700 cursor-pointer group"
                style={nodeStyle}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(item.id);
                }}
              >
                {/* Energy Field (Hover/Pulse) */}
                <div
                  className={`absolute rounded-full -inset-1 transition-opacity duration-300 ${
                    isPulsing || isExpanded ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  } ${isPulsing ? "animate-pulse" : ""}`}
                  style={{
                    background: `radial-gradient(circle, rgba(${colorData.hex},0.5) 0%, rgba(${colorData.hex},0) 70%)`,
                    width: `${item.energy * 0.5 + 40}px`,
                    height: `${item.energy * 0.5 + 40}px`,
                    left: `-${(item.energy * 0.5 + 40 - 48) / 2}px`,
                    top: `-${(item.energy * 0.5 + 40 - 48) / 2}px`,
                  }}
                />

                {/* Node Button */}
                <div
                  className={`
                    w-12 h-12 rounded-full flex items-center justify-center
                    backdrop-blur-md transition-all duration-500 transform relative z-10
                    ${
                      isExpanded
                        ? `${colorData.bg} text-obsidian ${colorData.border} scale-125`
                        : isRelated
                        ? `bg-surface-200 ${colorData.text} border-2 border-white/50 animate-pulse`
                        : `bg-obsidian/95 ${colorData.text} ${colorData.border} hover:scale-110`
                    }
                  `}
                  style={{
                    boxShadow: isExpanded || isRelated ? `0 0 20px rgba(${colorData.hex}, 0.5)` : `0 0 10px rgba(${colorData.hex}, 0.2)`
                  }}
                >
                  <Icon size={isExpanded ? 20 : 18} />
                </div>

                {/* Label (Outside Card) */}
                <div
                  className={`
                    absolute top-16 left-1/2 -translate-x-1/2 whitespace-nowrap
                    text-base font-display font-bold tracking-wider
                    transition-all duration-300 pointer-events-none drop-shadow-[0_0_10px_rgba(0,0,0,0.8)] z-10
                    ${isExpanded ? "opacity-0" : "opacity-100"}
                    ${colorData.text}
                  `}
                >
                  {item.category}
                </div>

                {/* Expanded Card (Replaces shadcn Card with custom glassmorphism) */}
                {isExpanded && (
                  <div className="absolute top-20 left-1/2 -translate-x-1/2 w-80 bg-obsidian/95 backdrop-blur-xl border border-border-glow rounded-xl shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden">
                    {/* Connector line */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-px h-4 bg-gradient-to-b from-accent-orange to-transparent" />
                    
                    <div className="p-5 border-b border-border-dim bg-gradient-to-br from-white/5 to-transparent">
                      <div className="flex justify-between items-center mb-3">
                        <div className="px-2 py-0.5 bg-accent-orange/10 border border-accent-orange/30 text-accent-orange text-[10px] uppercase font-mono tracking-widest rounded-sm">
                          {item.date}
                        </div>
                        <span className="text-[10px] font-mono text-text-low tracking-widest uppercase">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-display text-text-high leading-tight">
                        {item.title}
                      </h3>
                    </div>
                    
                    <div className="p-5">
                      <p className="text-sm text-text-low leading-relaxed mb-5 font-mono">
                        {item.content}
                      </p>

                      <div className="pt-4 border-t border-border-dim">
                        <div className="flex justify-between items-center text-xs mb-2">
                          <span className="flex items-center text-text-high font-mono">
                            <Zap size={12} className="mr-1.5 text-accent-orange" />
                            Compute Energy
                          </span>
                          <span className="font-mono text-text-low">{item.energy}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-surface-100 rounded-full overflow-hidden border border-border-dim">
                          <div
                            className="h-full bg-gradient-to-r from-accent-orange to-accent-neon rounded-full"
                            style={{ width: `${item.energy}%` }}
                          />
                        </div>
                      </div>

                      {item.relatedIds.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-border-dim">
                          <div className="flex items-center mb-3">
                            <LinkIcon size={12} className="text-text-low mr-1.5" />
                            <h4 className="text-[10px] uppercase tracking-widest font-mono text-text-low">
                              Connected Sequence Nodes
                            </h4>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {item.relatedIds.map((relatedId) => {
                              const relatedItem = timelineData.find((i) => i.id === relatedId);
                              return (
                                <button
                                  key={relatedId}
                                  className="flex items-center px-2 py-1 text-[10px] font-mono rounded border border-border-dim bg-surface-100 text-text-high hover:border-accent-orange hover:bg-accent-orange/10 transition-colors"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleItem(relatedId);
                                  }}
                                >
                                  {relatedItem?.category || `Node ${relatedId}`}
                                  <ArrowRight size={10} className="ml-1 opacity-50" />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
