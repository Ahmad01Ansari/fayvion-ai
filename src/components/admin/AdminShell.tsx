"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  FileText,
  PenSquare,
  Mail,
  ExternalLink,
  LogOut,
  Menu,
  X,
  ChevronRight,
  BookOpen,
  Users,
  Briefcase,
} from "lucide-react";

const BASE_NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true, adminOnly: false },
  { label: "Blog Articles", href: "/admin/blog", icon: FileText, exact: false, adminOnly: false },
  { label: "New Article", href: "/admin/blog/create", icon: PenSquare, exact: true, adminOnly: false },
  { label: "Portfolio", href: "/admin/portfolio", icon: Briefcase, exact: false, adminOnly: false },
  { label: "Inquiries", href: "/admin/contact", icon: Mail, exact: false, adminOnly: false },
  { label: "Team", href: "/admin/team", icon: Users, exact: false, adminOnly: true },
];

function getBreadcrumbs(pathname: string) {
  const crumbs: { label: string; href: string }[] = [{ label: "Admin", href: "/admin" }];

  if (pathname === "/admin") return crumbs;

  if (pathname.startsWith("/admin/blog")) {
    crumbs.push({ label: "Blog Articles", href: "/admin/blog" });

    if (pathname === "/admin/blog/create") {
      crumbs.push({ label: "New Article", href: "/admin/blog/create" });
    } else if (pathname.startsWith("/admin/blog/edit/")) {
      crumbs.push({ label: "Edit Article", href: pathname });
    }
  } else if (pathname.startsWith("/admin/contact")) {
    crumbs.push({ label: "Inquiries", href: "/admin/contact" });

    if (pathname !== "/admin/contact") {
      crumbs.push({ label: "Inquiry Detail", href: pathname });
    }
  } else if (pathname.startsWith("/admin/portfolio")) {
    crumbs.push({ label: "Portfolio", href: "/admin/portfolio" });

    if (pathname === "/admin/portfolio/create") {
      crumbs.push({ label: "New Project", href: "/admin/portfolio/create" });
    } else if (pathname.startsWith("/admin/portfolio/edit/")) {
      crumbs.push({ label: "Edit Project", href: pathname });
    }
  } else if (pathname.startsWith("/admin/team")) {
    crumbs.push({ label: "Team Management", href: "/admin/team" });
  }

  return crumbs;
}

interface AdminShellProps {
  children: React.ReactNode;
  userRole?: "admin" | "employee";
  userName?: string;
  userEmail?: string;
}

export function AdminShell({
  children,
  userRole = "employee",
  userName = "Team Member",
  userEmail = "",
}: AdminShellProps) {
  const pathname = usePathname() || "/admin";
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname === "/admin/login" || pathname === "/admin/change-password") {
    return <>{children}</>;
  }

  const navItems = BASE_NAV_ITEMS.filter((item) => !item.adminOnly || userRole === "admin");

  const breadcrumbs = getBreadcrumbs(pathname);

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;

    if (href === "/admin/blog" && pathname === "/admin/blog/create") return false;

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-surface-100 border-r border-border-dim/40">
      {/* Brand */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-border-dim/40">
        <Link href="/admin" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00F5D4] via-[#287BFF] to-[#6D28D9] flex items-center justify-center text-white font-display font-bold text-sm shadow-md">
            F
          </div>
          <div>
            <span className="font-display font-semibold text-sm text-text-high block leading-tight">
              FAYVION AI
            </span>
            <span className="text-[11px] text-accent-neon font-mono block leading-tight">
              Admin Studio
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-text-low hover:text-white hover:bg-white/5"
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto">
        <div className="px-3 mb-2 text-[11px] font-mono uppercase tracking-wider text-text-low/60">
          Workspace
        </div>
        {navItems.map((item) => {
          const active = isActive(item.href, item.exact);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? "bg-accent-orange text-white shadow-sm"
                  : "text-text-low hover:text-text-high hover:bg-white/5"
              }`}
            >
              <Icon size={17} className={active ? "text-white" : "text-text-low"} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <div className="pt-6 px-3 mb-2 text-[11px] font-mono uppercase tracking-wider text-text-low/60">
          Live Site
        </div>
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-text-low hover:text-text-high hover:bg-white/5 transition-all"
        >
          <span className="flex items-center gap-3">
            <ExternalLink size={16} />
            Home Page
          </span>
        </Link>
        <Link
          href="/blog"
          target="_blank"
          className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-text-low hover:text-text-high hover:bg-white/5 transition-all"
        >
          <span className="flex items-center gap-3">
            <BookOpen size={16} />
            Public Blog
          </span>
        </Link>
      </nav>

      {/* User & Sign Out */}
      <div className="p-3 border-t border-border-dim/40 space-y-2">
        <div className="px-3 py-2 rounded-xl bg-obsidian/60 border border-border-dim/40">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-text-high truncate">{userName}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-medium uppercase ${
                userRole === "admin"
                  ? "bg-accent-orange/20 text-accent-orange"
                  : "bg-accent-neon/15 text-accent-neon"
              }`}
            >
              {userRole}
            </span>
          </div>
          {userEmail && (
            <div className="text-[11px] text-text-low truncate mt-0.5">{userEmail}</div>
          )}
        </div>

        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-text-low hover:text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={17} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-obsidian text-text-high flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-[80vw] h-full">{sidebarContent}</div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Breadcrumb Bar */}
        <header className="h-16 px-4 sm:px-8 border-b border-border-dim/40 bg-obsidian/90 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-border-dim/40 text-text-low hover:text-white hover:bg-white/5"
              aria-label="Open navigation"
            >
              <Menu size={18} />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm overflow-x-auto">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;

                return (
                  <div key={crumb.href} className="flex items-center gap-1.5 whitespace-nowrap">
                    {idx > 0 && <ChevronRight size={14} className="text-text-low/50" />}
                    {isLast ? (
                      <span className="font-medium text-text-high">{crumb.label}</span>
                    ) : (
                      <Link
                        href={crumb.href}
                        className="text-text-low hover:text-accent-neon transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {pathname !== "/admin/blog/create" && (
              <Link
                href="/admin/blog/create"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-accent-orange hover:bg-accent-orange-hover text-white text-xs font-medium transition-colors"
              >
                <PenSquare size={14} />
                <span className="hidden sm:inline">Write Article</span>
              </Link>
            )}
          </div>
        </header>

        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
