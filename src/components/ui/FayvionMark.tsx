import { useId } from "react";

interface FayvionMarkProps {
  className?: string;
  size?: number;
}

export function FayvionMark({ className = "", size = 32 }: FayvionMarkProps) {
  const gradId = useId();

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="FAYVION AI"
    >
      <defs>
        <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="24" y1="34" x2="224" y2="224">
          <stop offset="0%" stopColor="#00F5D4" />
          <stop offset="35%" stopColor="#00D4FF" />
          <stop offset="70%" stopColor="#287BFF" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradId})`}>
        <path d="M 116 34 H 224 L 200 82 H 126 L 112 114 A 210 210 0 0 0 64 126 L 94 48 C 98 38 106 34 116 34 Z" />
        <path d="M 18 162 A 172 172 0 0 1 238 134 A 268 268 0 0 0 18 162 Z" />
        <path d="M 52 160 L 94 149 L 66 224 H 24 L 52 160 Z" />
        <path d="M 136 142 H 178 L 208 224 H 166 L 136 142 Z" />
      </g>
    </svg>
  );
}
