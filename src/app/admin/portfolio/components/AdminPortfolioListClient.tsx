"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit3, ExternalLink, FileText, Film, Images, Trash2, Search } from "lucide-react";
import { Project } from "@/types";
import { deletePortfolioProject } from "@/app/actions/portfolio";

export default function AdminPortfolioListClient({
  initialProjects,
  fromDb,
}: {
  initialProjects: Project[];
  fromDb: boolean;
}) {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [query, setQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleDelete = async (id?: string, title?: string) => {
    if (!id) return;

    if (!confirm(`Delete "${title}" from portfolio?`)) return;
    setDeletingId(id);
    const res = await deletePortfolioProject(id);
    setDeletingId(null);

    if (res.success) {
      setProjects((prev) => prev.filter((p) => p._id !== id));
      router.refresh();
    } else {
      alert(res.error || "Failed to delete project");
    }
  };

  return (
    <div className="space-y-6">
      {!fromDb && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs font-mono text-amber-300">
          Showing static fallback projects. Seed or create a project in MongoDB to edit live records.
        </div>
      )}

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-text-low absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or domains..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-100 border border-border-dim text-sm text-text-high focus:outline-none focus:border-accent-orange"
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((project) => (
          <div
            key={project._id || project.slug}
            className="bg-surface-100 border border-border-dim/60 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-border-glow transition-colors"
          >
            <div className="flex items-start gap-4 min-w-0">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-24 aspect-video rounded-lg object-cover border border-border-dim shrink-0"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-accent-neon/10 text-accent-neon border border-accent-neon/30">
                    {project.category}
                  </span>
                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                      project.publishStatus === "draft"
                        ? "bg-amber-500/10 text-amber-300 border border-amber-500/30"
                        : "bg-emerald-500/10 text-[#00F5D4] border border-[#00F5D4]/30"
                    }`}
                  >
                    {project.publishStatus === "draft" ? "Draft" : "Published"}
                  </span>
                </div>
                <h3 className="text-base font-display font-semibold text-text-high truncate">
                  {project.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-xs font-mono text-text-low">
                  <span className="inline-flex items-center gap-1">
                    <Images className="w-3.5 h-3.5 text-accent-orange" />
                    {project.screenshots?.length || 0} slides
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Film className="w-3.5 h-3.5 text-accent-neon" />
                    {project.video ? "Video attached" : "No video"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-[#00F5D4]" />
                    {project.pdfUrl ? "PDF brief" : "No PDF"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                href={`/portfolio/${project.slug}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-dim text-xs font-mono text-text-low hover:text-text-high hover:border-border-glow"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View</span>
              </Link>

              {project._id && (
                <>
                  <Link
                    href={`/admin/portfolio/edit/${project._id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-accent-orange/15 border border-accent-orange/40 text-xs font-mono text-accent-orange hover:bg-accent-orange hover:text-white transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </Link>

                  <button
                    type="button"
                    disabled={deletingId === project._id}
                    onClick={() => handleDelete(project._id, project.title)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-500/30 text-xs font-mono text-red-400 hover:bg-red-500/15 disabled:opacity-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
