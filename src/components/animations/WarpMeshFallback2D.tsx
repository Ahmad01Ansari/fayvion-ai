"use client";

import { useEffect, useRef } from "react";

interface WarpMeshFallback2DProps {
  color1?: string;
  color2?: string;
  speed?: number;
}

export function WarpMeshFallback2D({
  color1 = "#287BFF",
  color2 = "#00D4FF",
  speed = 0.9,
}: WarpMeshFallback2DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;

      if (!parent) return;
      width = parent.clientWidth || 320;
      height = parent.clientHeight || 380;
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const x1 = width * (0.35 + Math.sin(t) * 0.25);
      const y1 = height * (0.35 + Math.cos(t * 0.8) * 0.2);
      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, width * 0.8);
      g1.addColorStop(0, color1);
      g1.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const x2 = width * (0.65 + Math.cos(t * 1.1) * 0.25);
      const y2 = height * (0.65 + Math.sin(t * 0.9) * 0.2);
      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, width * 0.75);
      g2.addColorStop(0, color2);
      g2.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      ctx.globalAlpha = 1;
      t += 0.025 * speed;
      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [color1, color2, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full pointer-events-none"
    />
  );
}
