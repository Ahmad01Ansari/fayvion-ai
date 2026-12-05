"use client";

import React from "react";

interface IdenticonAvatarProps {
  name: string;
  image?: string;
  size?: number;
  className?: string;
}

const PALETTE = [
  "#287BFF",
  "#00D4FF",
  "#00F5D4",
  "#6D28D9",
  "#3B82F6",
  "#10B981",
  "#06B6D4",
  "#8B5CF6",
];

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Renders a real profile photo when `image` is provided, otherwise generates
 * a deterministic 5x5 symmetric GitHub-style pixel identicon from `name`.
 */
export function IdenticonAvatar({
  name,
  image,
  size = 40,
  className = "",
}: IdenticonAvatarProps) {
  if (image) {
    return (
      <img
        width={size}
        height={size}
        src={image}
        alt={name}
        className={`rounded-full object-cover border border-border-dim shrink-0 ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  const hash = hashString(name.trim().toLowerCase());
  const color = PALETTE[hash % PALETTE.length];

  // Build 5x5 symmetric grid (columns 0..2 mirrored to 4..2)
  const cells: { x: number; y: number }[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 3; col++) {
      const bitIndex = row * 3 + col;
      const isFilled = ((hash >>> bitIndex) & 1) === 1;
      if (isFilled) {
        cells.push({ x: col, y: row });
        if (col < 2) {
          cells.push({ x: 4 - col, y: row });
        }
      }
    }
  }

  // Ensure at least a few pixels are always visible
  if (cells.length === 0) {
    cells.push({ x: 2, y: 1 }, { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 2, y: 3 });
  }

  return (
    <div
      role="img"
      aria-label={`${name} avatar`}
      className={`rounded-full overflow-hidden border border-border-dim bg-[#101722] flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 7 7"
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="crispEdges"
      >
        <rect width="7" height="7" fill="#101722" />
        {cells.map((cell, idx) => (
          <rect
            key={idx}
            x={cell.x + 1}
            y={cell.y + 1}
            width="1"
            height="1"
            fill={color}
          />
        ))}
      </svg>
    </div>
  );
}
