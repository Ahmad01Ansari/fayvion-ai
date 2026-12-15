import {
  FileText,
  Mail,
  PenSquare,
  ArrowRight,
  Eye,
  CheckCircle2,
  ExternalLink,
  Clock,
} from "lucide-react";
import Link from "next/link";
import { getBlogs } from "../actions/blog";
import { getSubmissions } from "../actions/contact";
import { getStageMeta } from "@/constants/lead-stages";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard | FAYVION AI Admin",
};

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  const [{ data: blogs = [] }, { data: contacts = [] }] = await Promise.all([
    getBlogs({ sort: { publishedAt: -1, createdAt: -1 } }),
    getSubmissions(),
  ]);

  const totalBlogs = blogs.length;
  const publishedBlogs = blogs.filter((b: any) => b.status === "published").length;
  const totalViews = blogs.reduce((acc: number, b: any) => acc + (b.views || 0), 0);
  const newInquiries = contacts.filter((c: any) => c.status === "new").length;

  const recentBlogs = blogs.slice(0, 4);
  const recentContacts = contacts.slice(0, 4);

  const kpis = [
    {
      label: "Total Articles",
      value: totalBlogs,
      sub: `${publishedBlogs} published`,
      icon: FileText,
      accent: "text-accent-orange",
      href: "/admin/blog",
    },
    {
      label: "Published Live",
      value: publishedBlogs,
      sub: `${totalBlogs - publishedBlogs} drafts`,
      icon: CheckCircle2,
      accent: "text-[#00F5D4]",
      href: "/admin/blog",
    },
    {
      label: "Total Article Views",
      value: totalViews,
      sub: "Across all posts",
      icon: Eye,
      accent: "text-accent-neon",
      href: "/blog",
    },
    {
      label: "New Inquiries",
      value: newInquiries,
      sub: `${contacts.length} total leads`,
      icon: Mail,
      accent: "text-purple-400",
      href: "/admin/contact",
    },
  ];

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-accent-neon uppercase tracking-widest block mb-2">
            Overview
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-semibold text-text-high tracking-tight">
            Welcome back, {session.user?.name || "Admin"}
          </h1>
          <p className="mt-1.5 text-sm text-text-low">
            Manage FAYVION AI articles, track readership, and respond to client inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/blog"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border-dim/60 bg-surface-100 text-sm text-text-low hover:text-white hover:border-border-glow transition-colors"
          >
            <ExternalLink size={15} />
            View Live Blog
          </Link>
          <Link
            href="/admin/blog/create"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover text-white text-sm font-medium transition-colors"
          >
            <PenSquare size={15} />
            New Article
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;

          return (
            <Link
              key={kpi.label}
              href={kpi.href}
              target={kpi.href === "/blog" ? "_blank" : undefined}
              className="group bg-surface-100 border border-border-dim/50 hover:border-accent-orange/60 rounded-2xl p-6 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-text-low">{kpi.label}</span>
                <Icon size={18} className={kpi.accent} />
              </div>
              <div className="text-3xl font-display font-bold text-text-high mb-1">
                {kpi.value}
              </div>
              <div className="text-xs text-text-low/80">{kpi.sub}</div>
            </Link>
          );
        })}
      </div>

      {/* Recent Articles & Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Articles */}
        <section className="bg-surface-100 border border-border-dim/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-display font-semibold text-text-high">
                Recent Articles
              </h2>
              <p className="text-xs text-text-low">Latest drafts and published posts</p>
            </div>
            <Link
              href="/admin/blog"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-neon hover:text-white transition-colors"
            >
              Manage all <ArrowRight size={14} />
            </Link>
          </div>

          {recentBlogs.length === 0 ? (
            <div className="py-10 text-center text-sm text-text-low">
              No articles yet.{" "}
              <Link href="/admin/blog/create" className="text-accent-orange hover:underline">
                Write your first article
              </Link>
              .
            </div>
          ) : (
            <div className="divide-y divide-border-dim/30">
              {recentBlogs.map((blog: any) => (
                <Link
                  key={blog._id}
                  href={`/admin/blog/edit/${blog._id}`}
                  className="flex items-center justify-between gap-4 py-3.5 group hover:bg-white/[0.02] -mx-2 px-2 rounded-xl transition-colors"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium text-text-high group-hover:text-accent-neon transition-colors truncate">
                      {blog.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-text-low">
                      <span>{blog.category}</span>
                      <span>·</span>
                      <span>{blog.views || 0} views</span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                      blog.status === "published"
                        ? "bg-[#00F5D4]/10 text-[#00F5D4]"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {blog.status === "published" ? "Published" : "Draft"}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Recent Inquiries */}
        <section className="bg-surface-100 border border-border-dim/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-display font-semibold text-text-high">
                Recent Inquiries
              </h2>
              <p className="text-xs text-text-low">Latest project & consultation leads</p>
            </div>
            <Link
              href="/admin/contact"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-neon hover:text-white transition-colors"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {recentContacts.length === 0 ? (
            <div className="py-10 text-center text-sm text-text-low">
              No inquiries received yet.
            </div>
          ) : (
            <div className="divide-y divide-border-dim/30">
              {recentContacts.map((lead: any) => (
                <Link
                  key={lead._id}
                  href={`/admin/contact/${lead._id}`}
                  className="flex items-center justify-between gap-4 py-3.5 group hover:bg-white/[0.02] -mx-2 px-2 rounded-xl transition-colors"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium text-text-high group-hover:text-accent-neon transition-colors truncate">
                      {lead.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-xs text-text-low truncate">
                      <Clock size={12} className="shrink-0" />
                      <span className="truncate">
                        {lead.service?.split("-").join(" ")} · {lead.email}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-0.5 rounded-full border text-[11px] font-medium ${
                      getStageMeta(lead.status).badgeClass
                    }`}
                  >
                    {getStageMeta(lead.status).label}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
