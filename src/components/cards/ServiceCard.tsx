"use client";

import { Service } from "@/types";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import * as IconMap from "lucide-react";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { View } from "@react-three/drei";
import { WarpMesh } from "../animations/WarpMesh";
import { WarpMeshFallback2D } from "../animations/WarpMeshFallback2D";
import { useWebGLSupport } from "@/lib/webgl";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

const colors = [
  { c1: "#287BFF", c2: "#00D4FF" },
  { c1: "#00D4FF", c2: "#00F5D4" },
  { c1: "#6D28D9", c2: "#287BFF" },
  { c1: "#00D4FF", c2: "#287BFF" },
  { c1: "#00F5D4", c2: "#6D28D9" },
  { c1: "#00D4FF", c2: "#00F5D4" },
];

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconRender = (IconMap as any)[service.icon] || IconMap.Box;
  const [isHovered, setIsHovered] = useState(false);
  const hasWebGL = useWebGLSupport();
  const colorCombo = colors[index % colors.length];
  const column = index % 3;

  const initialVariant =
    column === 0
      ? { opacity: 0, x: -160, rotateY: 14, scale: 0.92 }
      : column === 1
        ? { opacity: 0, scale: 0.65, y: 28 }
        : { opacity: 0, x: 160, rotateY: -14, scale: 0.92 };

  return (
    <motion.div
      initial={initialVariant}
      whileInView={{ opacity: 1, x: 0, y: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.45, margin: "0px 0px -60px 0px" }}
      transition={{
        duration: 1.05,
        delay: column === 1 ? 0.32 : 0.18,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full will-change-transform"
    >
      <Link
        href={`/services/${service.slug}`}
        className="block h-full group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
      <div
        className="h-[380px] md:h-full relative overflow-hidden flex flex-col rounded-xl"
      >
        {/* R3F View Portal (or 2D Canvas fallback when WebGL is disabled) */}
        {isHovered && (
          <div className="absolute inset-0 z-0 opacity-60 transition-opacity duration-500">
            {hasWebGL ? (
              <View className="w-full h-full">
                <WarpMesh color1={colorCombo.c1} color2={colorCombo.c2} speed={0.9} />
              </View>
            ) : (
              <WarpMeshFallback2D color1={colorCombo.c1} color2={colorCombo.c2} speed={0.9} />
            )}
          </div>
        )}
        {/* Subtle animated grain overlay on hover */}
        <div className="absolute inset-0 z-[1] opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjgiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9IjEiLz48L3N2Zz4=')]" />

        {/* Content Container */}
        <div className="relative z-10 h-full bg-surface-100/90 group-hover:bg-surface-100/75 p-8 flex flex-col border border-border-dim/60 group-hover:border-border-glow transition-all duration-500 rounded-xl">
          {/* Stark lines mimicking IDE grids */}
          <div className="absolute top-0 left-8 w-[1px] h-4 bg-border-dim/50" />
          <div className="absolute top-8 left-0 w-4 h-[1px] bg-border-dim/50" />

          <div className="relative z-10 flex-grow">
            <div className="w-10 h-10 mb-6 text-white opacity-80 group-hover:opacity-100 group-hover:text-accent-orange transition-colors duration-300">
              <IconRender size={24} strokeWidth={1} />
            </div>
            
            <h3 className="text-xl font-mono text-white font-bold mb-4 flex items-center">
               <span className="text-accent-orange opacity-80 mr-2">{"//"}</span>
               {service.title}
               {isHovered && (
                 <span className="inline-block w-2 h-4 bg-white ml-2 animate-pulse" />
               )}
            </h3>
            
            <p className="text-gray-300 leading-relaxed font-mono text-sm max-w-[90%]">
              {service.shortDescription}
            </p>
          </div>

          <div className="relative z-10 flex items-center text-xs font-mono font-bold tracking-widest uppercase text-white mt-10 group-hover:text-accent-orange transition-colors duration-300">
            Execute Protocol
            <ArrowRight size={14} className="ml-2 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </div>

          {/* Full Circle Border Animation */}
          <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent-orange to-accent-neon group-hover:w-full transition-all duration-500 ease-in-out z-20 rounded-t-xl" />
          <div className="absolute top-0 right-0 w-[2px] h-0 bg-gradient-to-b from-accent-neon to-accent-orange group-hover:h-full transition-all duration-500 delay-500 ease-in-out z-20 rounded-r-xl" />

          <div className="absolute top-0 left-0 w-[2px] h-0 bg-gradient-to-b from-accent-orange to-accent-neon group-hover:h-full transition-all duration-500 ease-in-out z-20 rounded-l-xl" />
          <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent-orange to-accent-neon group-hover:w-full transition-all duration-500 delay-500 ease-in-out z-20 rounded-b-xl" />
        </div>
      </div>
      </Link>
    </motion.div>
  );
}
