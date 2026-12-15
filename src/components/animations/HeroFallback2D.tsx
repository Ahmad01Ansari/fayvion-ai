"use client";

import { useEffect, useRef } from "react";

function fract(x: number): number {
  return x - Math.floor(x);
}

function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function rnd(x: number, y: number): number {
  let px = fract(x * 12.9898);
  let py = fract(y * 78.233);
  const d = px * (px + 34.56) + py * (py + 34.56);
  px += d;
  py += d;

  return fract(px * py);
}

function valueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = rnd(ix, iy);
  const b = rnd(ix + 1, iy);
  const c = rnd(ix, iy + 1);
  const d = rnd(ix + 1, iy + 1);

  return mix(mix(a, b, ux), mix(c, d, ux), uy);
}

function fbm(px: number, py: number): number {
  let t = 0;
  let a = 1.0;
  let x = px;
  let y = py;

  for (let i = 0; i < 4; i++) {
    t += a * valueNoise(x, y);
    const nx = 2.0 * (x * 1.0 + y * 0.2);
    const ny = 2.0 * (x * -0.5 + y * 1.2);
    x = nx;
    y = ny;
    a *= 0.5;
  }

  return t;
}

function clouds(px: number, py: number): number {
  let d = 1.0;
  let t = 0.0;
  let x = px;
  let y = py;

  for (let i = 0; i < 3; i++) {
    const offset = i * 10.0 + x * 0.2 + 0.2 * (1.0 + i) * y + d + i * i;
    const a = d * fbm(offset + x, offset + y);
    t = mix(t, d, Math.min(1, Math.max(0, a)));
    d = a;
    const scale = 2.0 / (i + 1.0);
    x *= scale;
    y *= scale;
  }

  return t;
}

interface CurvedMeteor {
  x: number;
  baseY: number;
  vx: number;
  length: number;
  thickness: number;
  alpha: number;
  amp: number;
  freq: number;
  phase: number;
  isCyan: boolean;
}

export function HeroFallback2D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Offscreen low-res FBM nebula canvas upscaled smoothly
    const CLOUD_W = 144;
    const CLOUD_H = 81;
    const cloudCanvas = document.createElement("canvas");
    cloudCanvas.width = CLOUD_W;
    cloudCanvas.height = CLOUD_H;
    const cloudCtx = cloudCanvas.getContext("2d");
    const imgData = cloudCtx ? cloudCtx.createImageData(CLOUD_W, CLOUD_H) : null;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let time = 0;
    let lastCloudUpdate = -1;

    const createMeteor = (randomX = false): CurvedMeteor => ({
      x: randomX ? 0.15 + Math.random() * 0.65 : 0.08 + Math.random() * 0.12,
      baseY: 0.48 + (Math.random() - 0.5) * 0.28,
      vx: 0.0022 + Math.random() * 0.0028,
      length: 130 + Math.random() * 190,
      thickness: 1.1 + Math.random() * 1.5,
      alpha: 0.5 + Math.random() * 0.45,
      amp: 14 + Math.random() * 24,
      freq: 0.012 + Math.random() * 0.01,
      phase: Math.random() * Math.PI * 2,
      isCyan: Math.random() > 0.4,
    });

    const meteors: CurvedMeteor[] = Array.from({ length: 12 }, () => createMeteor(true));

    const resize = () => {
      const parent = canvas.parentElement;

      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const renderClouds = (t: number) => {
      if (!cloudCtx || !imgData) return;
      const data = imgData.data;
      const minDim = Math.min(CLOUD_W, CLOUD_H);

      for (let py = 0; py < CLOUD_H; py++) {
        const uvY = (py - 0.5 * CLOUD_H) / minDim;

        for (let px = 0; px < CLOUD_W; px++) {
          const uvX = (px - 0.5 * CLOUD_W) / minDim;
          // Calm, slow drift (t * 0.12) so it never feels dizzying
          const bg = clouds(uvX * 2.0 + t * 0.12, -uvY);
          const intensity = Math.max(0, Math.min(1, (bg - 0.22) * 0.78));

          // Global Midnight Navy (#0B111E = 11,17,30) -> Prism Blue (#287BFF)
          const r = Math.min(255, Math.floor(11 + intensity * 29 + Math.pow(intensity, 2) * 28));
          const g = Math.min(255, Math.floor(17 + intensity * 78 + Math.pow(intensity, 2) * 48));
          const b = Math.min(255, Math.floor(30 + intensity * 175 + Math.pow(intensity, 2) * 45));

          const idx = (py * CLOUD_W + px) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }

      cloudCtx.putImageData(imgData, 0, 0);
    };

    const drawFrame = () => {
      if (!width || !height) return;

      if (lastCloudUpdate < 0 || time - lastCloudUpdate >= 0.08) {
        renderClouds(time);
        lastCloudUpdate = time;
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(cloudCanvas, 0, 0, width, height);

      // Edge vignette locked to global #0B111E
      const vig = ctx.createRadialGradient(
        width * 0.52,
        height * 0.48,
        Math.min(width, height) * 0.15,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.75
      );

      vig.addColorStop(0, "rgba(11, 17, 30, 0)");
      vig.addColorStop(1, "rgba(11, 17, 30, 0.78)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);

      // Bottom blend into #0B111E so section transition is seamless
      const bottomFade = ctx.createLinearGradient(0, height * 0.75, 0, height);
      bottomFade.addColorStop(0, "rgba(11, 17, 30, 0)");
      bottomFade.addColorStop(1, "#0B111E");
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, height * 0.75, width, height * 0.25);

      // Sine/Cosine curved glowing meteor trails
      ctx.globalCompositeOperation = "screen";
      const SEGMENTS = 14;

      for (let i = 0; i < meteors.length; i++) {
        const m = meteors[i];

        if (!prefersReducedMotion) {
          m.x += m.vx;

          if (m.x > 0.82) {
            meteors[i] = createMeteor(false);
            continue;
          }
        }

        const headX = m.x * width;
        const tailX = headX - m.length;

        const getY = (px: number) =>
          m.baseY * height + Math.sin(px * m.freq + m.phase + time * 0.8) * m.amp;

        for (let s = 0; s < SEGMENTS; s++) {
          const t0 = s / SEGMENTS;
          const t1 = (s + 1) / SEGMENTS;
          const x0 = tailX + m.length * t0;
          const x1 = tailX + m.length * t1;
          const y0 = getY(x0);
          const y1 = getY(x1);

          const segAlpha = Math.pow(t1, 1.8) * m.alpha;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.strokeStyle = m.isCyan
            ? `rgba(0, 212, 255, ${segAlpha})`
            : `rgba(147, 197, 253, ${segAlpha})`;
          ctx.lineWidth = Math.max(0.5, m.thickness * t1);
          ctx.stroke();
        }

        const headY = getY(headX);
        const headR = 10 + m.thickness * 3;
        const glow = ctx.createRadialGradient(headX, headY, 0, headX, headY, headR);
        glow.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
        glow.addColorStop(
          0.35,
          m.isCyan ? `rgba(0, 245, 212, ${m.alpha * 0.65})` : `rgba(40, 123, 255, ${m.alpha * 0.65})`
        );
        glow.addColorStop(1, "rgba(11, 17, 30, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(headX, headY, headR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
    };

    const animate = () => {
      if (!document.hidden && !prefersReducedMotion) {
        time += 0.016;
      }

      drawFrame();

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
