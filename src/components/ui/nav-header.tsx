"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export interface NavHeaderLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export function NavHeader({ links }: { links: NavHeaderLink[] }) {
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  return (
    <ul
      className="relative mx-auto flex w-fit rounded-full border border-border-dim bg-obsidian/40 backdrop-blur-md p-1 shadow-2xl shadow-primary/5"
      onMouseLeave={() => setPosition((pv) => ({ ...pv, opacity: 0 }))}
    >
      {links.map((link) => (
        <Tab key={link.href} link={link} setPosition={setPosition} />
      ))}
      <Cursor position={position} />
    </ul>
  );
}

const Tab = ({
  link,
  setPosition,
}: {
  link: NavHeaderLink;
  setPosition: React.Dispatch<
    React.SetStateAction<{ left: number; width: number; opacity: number }>
  >;
}) => {
  const ref = useRef<HTMLLIElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (link.children?.length) setOpen(true);

        if (!ref.current) return;
        const { width } = ref.current.getBoundingClientRect();
        setPosition({
          width,
          opacity: 1,
          left: ref.current.offsetLeft,
        });
      }}
      onMouseLeave={() => setOpen(false)}
      className="relative z-10 block cursor-pointer px-4 py-2 text-xs uppercase tracking-widest text-text-high transition-colors md:px-6 md:py-2.5 md:text-sm font-mono hover:text-accent-orange"
    >
      <Link href={link.href} className="inline-flex items-center gap-1.5">
        <span>{link.label}</span>
        {link.children?.length ? (
          <ChevronDown
            size={13}
            className={`transition-transform duration-200 ${open ? "rotate-180 text-accent-neon" : "opacity-70"}`}
          />
        ) : null}
      </Link>

      <AnimatePresence>
        {open && link.children?.length ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72 z-50"
          >
            <div className="rounded-xl border border-border-dim bg-surface-100/95 backdrop-blur-xl p-2 shadow-2xl shadow-black/50">
              {link.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3.5 py-2.5 text-xs normal-case tracking-normal font-mono text-text-low hover:text-text-high hover:bg-surface-200/80 transition-colors"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
};

const Cursor = ({
  position,
}: {
  position: { left: number; width: number; opacity: number };
}) => {
  return (
    <motion.li
      animate={position}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="absolute z-0 h-8 md:h-[38px] rounded-full bg-surface-200/80 border border-border-dim shadow-[0_0_15px_rgba(0,212,255,0.1)]"
      style={{ top: "4px" }}
    />
  );
};
