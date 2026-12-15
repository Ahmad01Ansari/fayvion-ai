import { Briefcase, CheckCircle2, FileText, Plus, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { getPortfolioProjects } from "@/app/actions/portfolio";
import AdminPortfolioListClient from "./components/AdminPortfolioListClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Portfolio Projects | FAYVION AI Admin",
};

export default async function AdminPortfolioPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  const { data: projects = [], fromDb } = await getPortfolioProjects({ includeDrafts: true });
  const total = projects.length;
  const published = projects.filter((p) => p.publishStatus !== "draft").length;
  const withMedia = projects.filter((p) => (p.screenshots?.length || 0) > 0 || p.pdfUrl).length;

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto">
      <div className="mb-8">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-xs text-text-low hover:text-accent-neon transition-colors mb-4"
        >
          <ArrowLeft size={14} />
          Back to Dashboard
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-semibold text-text-high tracking-tight">
              Portfolio Showcase
            </h1>
            <p className="text-sm text-text-low mt-1">
              Configure domain projects, upload slideshow screenshots, attach demo videos, and manage PDF briefs.
            </p>
          </div>

          <Link
            href="/admin/portfolio/create"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent-orange hover:bg-accent-orange-hover text-white font-medium text-sm transition-colors shrink-0"
          >
            <Plus size={16} />
            Add Portfolio Project
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-text-low font-medium">Total Projects</span>
            <Briefcase className="text-accent-orange" size={18} />
          </div>
          <span className="text-3xl font-display font-bold text-text-high">{total}</span>
        </div>

        <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-text-low font-medium">Published Live</span>
            <CheckCircle2 className="text-[#00F5D4]" size={18} />
          </div>
          <span className="text-3xl font-display font-bold text-text-high">{published}</span>
        </div>

        <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-text-low font-medium">With Slides &amp; PDFs</span>
            <FileText className="text-accent-neon" size={18} />
          </div>
          <span className="text-3xl font-display font-bold text-text-high">{withMedia}</span>
        </div>
      </div>

      <AdminPortfolioListClient initialProjects={projects} fromDb={Boolean(fromDb)} />
    </div>
  );
}
