import Link from "next/link";
import { Button } from "../ui/Button";
import { FOOTER_LINKS } from "@/constants/navigation";
import { SITE_CONFIG } from "@/constants/site";
import { ArrowRight, Link as LinkIcon, MessageCircle, Globe } from "lucide-react";
import { TextHoverEffect, FooterBackgroundGradient } from "../ui/hover-footer";
import { FayvionMark } from "../ui/FayvionMark";

export function Footer() {
  return (
    <footer className="bg-obsidian relative w-full overflow-hidden border-t border-border-dim">
      <div className="w-full px-4 md:px-8 mx-auto pt-20 z-40 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2.5 text-2xl font-display font-bold tracking-tight text-text-high">
              <FayvionMark size={30} />
              <span>{SITE_CONFIG.name}</span>
            </Link>
            <p className="text-text-low text-sm leading-relaxed max-w-xs">
              {SITE_CONFIG.description}
            </p>
            
            <div className="mt-4">
              <h4 className="text-sm font-medium text-text-high mb-3">Subscribe to our newsletter</h4>
              <form className="flex gap-2 relative z-50">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-surface-100 border border-border-dim rounded-lg px-4 py-2 text-sm text-text-high focus:outline-none focus:border-border-glow w-full transition-colors relative z-50"
                />
                <Button size="sm" type="submit" icon={<ArrowRight size={16} />}>
                  Subscribe
                </Button>
              </form>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-sm font-medium text-text-high mb-6 uppercase tracking-wider">Services</h4>
              <ul className="flex flex-col gap-4">
                {FOOTER_LINKS.services.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-text-low hover:text-accent-orange transition-colors relative z-50">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-text-high mb-6 uppercase tracking-wider">Industries</h4>
              <ul className="flex flex-col gap-4">
                {FOOTER_LINKS.industries.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-text-low hover:text-accent-orange transition-colors relative z-50">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-text-high mb-6 uppercase tracking-wider">Company</h4>
              <ul className="flex flex-col gap-4">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-text-low hover:text-accent-orange transition-colors relative z-50">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 pt-8 relative z-50">
          <p className="text-xs text-text-low">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4 text-text-low">
            <a href={SITE_CONFIG.social.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-accent-orange transition-colors">
              <MessageCircle size={18} />
              <span className="sr-only">Twitter</span>
            </a>
            <a href={SITE_CONFIG.social.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-accent-orange transition-colors">
              <LinkIcon size={18} />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href={SITE_CONFIG.social.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent-orange transition-colors">
              <Globe size={18} />
              <span className="sr-only">GitHub</span>
            </a>
          </div>
        </div>

        <hr className="border-t border-border-dim relative z-50 mt-4 mb-0" />
      </div>

      {/* Text hover effect */}
      <div className="flex h-[8rem] sm:h-[15rem] md:h-[22rem] w-full pointer-events-auto items-end overflow-hidden mt-8">
        <TextHoverEffect text="FAYVION" className="z-40 w-full" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}
