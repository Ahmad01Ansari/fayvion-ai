import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  icon,
  className,
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-bold font-mono uppercase tracking-widest transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-accent-orange text-white hover:bg-accent-orange-hover active:scale-[0.98] shadow-[0_0_30px_rgba(40,123,255,0.15)] hover:shadow-[0_0_40px_rgba(40,123,255,0.25)]",
    ghost:
      "bg-transparent border border-border-dim text-text-high hover:border-border-glow hover:bg-surface-100",
    outline:
      "bg-transparent border border-border-glow text-text-high hover:bg-surface-200",
  };

  const sizes = {
    sm: "px-6 py-2.5 text-[10px] md:text-xs",
    md: "px-8 py-4 text-xs md:text-sm",
    lg: "px-12 py-5 text-sm md:text-base",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {icon && <span className="ml-1">{icon}</span>}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
      {icon && <span className="ml-1">{icon}</span>}
    </button>
  );
}
