"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";
import { NAV_ITEMS } from "@/constants/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { NavHeader } from "../ui/nav-header";
import { FayvionMark } from "../ui/FayvionMark";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  return (
    <>
      <motion.header
        initial={{ backgroundColor: "rgba(11, 17, 30, 0)", borderBottomColor: "rgba(30, 41, 59, 0)" }}
        animate={{ 
          backgroundColor: scrolled || isOpen ? "#0B111E" : "rgba(11, 17, 30, 0)",
          borderBottomColor: scrolled || isOpen ? "rgba(30, 41, 59, 1)" : "rgba(30, 41, 59, 0)",
          backdropFilter: scrolled || isOpen ? "blur(16px)" : "blur(0px)" 
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-[1000] border-b transition-all duration-300"
      >
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <Link href="/" className="relative z-[1100] flex items-center gap-2.5 group">
              <FayvionMark size={34} className="group-hover:scale-105 transition-transform" />
              <span className="text-xl font-display font-bold text-text-high tracking-tight">
                {SITE_CONFIG.name}
              </span>
            </Link>

            {/* Desktop Nav - Centered */}
            <nav className="hidden md:flex flex-1 justify-center items-center px-8">
              <NavHeader links={NAV_ITEMS} />
            </nav>

            {/* Right Action Button */}
            <div className="hidden md:flex items-center gap-4">
              <Link href="/contact">
                <Button size="sm">Start a Project</Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden relative z-[1100] p-2 text-text-high outline-none"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300, mass: 1 }}
            className="fixed inset-0 bg-black z-[990] md:hidden flex flex-col pt-32 pb-12 px-8 overflow-y-auto"
            style={{ backgroundColor: '#0B111E', opacity: 1 }}
          >
            {/* Added a base solid layer for absolute opacity */}
            <div className="absolute inset-0 bg-[#0B111E] -z-10" />
            
            <div className="flex flex-col min-h-full">
              {/* Staggered Links */}
              <div className="flex flex-col gap-6 relative z-10">
                {NAV_ITEMS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                  >
                    <Link
                      href={link.href}
                      className="text-4xl lg:text-5xl font-display font-bold text-text-high hover:text-accent-orange transition-colors flex items-center justify-between group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span>{link.label}</span>
                      <span className="text-xl text-text-low group-hover:text-accent-neon group-hover:translate-x-2 transition-all">→</span>
                    </Link>
                    {link.children?.length ? (
                      <div className="mt-3 pl-4 border-l border-border-dim flex flex-col gap-2">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setIsOpen(false)}
                            className="text-sm font-mono text-text-low hover:text-accent-neon transition-colors py-1"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </motion.div>
                ))}
              </div>

              {/* Bottom Action Section */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-auto pt-12 border-t border-border-dim relative z-10"
              >
                <Link href="/contact" onClick={() => setIsOpen(false)} className="block mb-8">
                  <Button size="lg" className="w-full text-lg h-16 shadow-glow-orange border-none hvr-shutter-out-horizontal">
                    Start a Project
                  </Button>
                </Link>
                <div className="flex items-center justify-between text-[10px] font-mono text-text-low uppercase tracking-[0.3em]">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-trace animate-pulse" />
                    FAYVION OS
                  </span>
                  <span>v.2026</span>
                </div>
              </motion.div>
            </div>

            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent-orange/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
