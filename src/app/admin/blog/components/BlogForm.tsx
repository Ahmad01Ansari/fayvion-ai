"use client";

import {
  ArrowLeft,
  Save,
  Image as ImageIcon,
  Upload,
  Rocket,
  AlertCircle,
  XCircle,
  Loader2,
  SlidersHorizontal,
  X,
  Search,
} from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import TipTapEditor from "@/components/editor/TipTapEditor";
import { createBlog, updateBlog } from "@/app/actions/blog";
import { useRouter } from "next/navigation";
import { SITE_CONFIG } from "@/constants/site";

interface BlogFormProps {
  initialData?: any;
  isEdit?: boolean;
  blogId?: string;
}

const CATEGORIES = [
  "AI & Agents",
  "RPA & Automation",
  "Full-Stack Web",
  "Android & Mobile",
  "Case Studies",
  "Cloud & Architecture",
];

export default function BlogForm({ initialData, isEdit, blogId }: BlogFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [stats, setStats] = useState({
    words: 0,
    readTime: initialData?.readTime || 1,
  });

  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    shortDescription: initialData?.shortDescription || "",
    content: initialData?.content || null,
    coverImage: initialData?.coverImage || "",
    category: initialData?.category || "AI & Agents",
    tags: initialData?.tags || ([] as string[]),
    author: initialData?.author || "Fayvion AI Team",
    status: (initialData?.status || "draft") as "draft" | "published",
    isFeatured: initialData?.isFeatured || false,
    seoTitle: initialData?.seoTitle || "",
    seoDescription: initialData?.seoDescription || "",
  });

  const [error, setError] = useState<string | null>(null);
  const contentRef = useRef<any>(initialData?.content || null);
  const coverFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isEdit && formData.title) {
      const slug = formData.title
        .toLowerCase()
        .replace(/[^\w ]+/g, "")
        .replace(/ +/g, "-");

      setFormData((prev) => ({ ...prev, slug }));
    }
  }, [formData.title, isEdit]);

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;
    setIsUploadingCover(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();

      if (res.ok && data.url) {
        setFormData((prev) => ({ ...prev, coverImage: data.url }));
      } else {
        setError(data.error || "Cover upload failed.");
      }
    } catch {
      setError("Cover upload failed.");
    } finally {
      setIsUploadingCover(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (status: "draft" | "published") => {
    setIsSubmitting(true);
    setError(null);

    try {
      const dataToSubmit = {
        ...formData,
        status,
        readTime: stats.readTime,
        content: contentRef.current,
      };

      const result =
        isEdit && blogId
          ? await updateBlog(blogId, dataToSubmit)
          : await createBlog(dataToSubmit);

      if (result.success) {
        router.push("/admin/blog");
        router.refresh();
      } else {
        setError(result.error);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err: any) {
      setError(err.message || "Failed to save article.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const serpTitle = formData.seoTitle || formData.title || "Your Article Title | FAYVION AI";

  const serpDesc =
    formData.seoDescription ||
    formData.shortDescription ||
    "Add a concise summary so readers and search engines immediately understand your article.";

  return (
    <div className="min-h-screen bg-obsidian">
      {/* LinkedIn-Style Top Publishing Bar */}
      <div className="sticky top-0 z-30 border-b border-border-dim bg-obsidian/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/blog"
              className="w-9 h-9 rounded-lg border border-border-dim flex items-center justify-center text-text-low hover:text-text-high hover:border-border-glow transition-colors"
              title="Back to Articles"
            >
              <ArrowLeft size={16} />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-display font-semibold text-text-high">
                  {isEdit ? "Edit Article" : "Write Article"}
                </span>
                <span
                  className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                    formData.status === "published"
                      ? "text-[#00F5D4] border-[#00F5D4]/30 bg-[#00F5D4]/10"
                      : "text-text-low border-border-dim bg-surface-100"
                  }`}
                >
                  {formData.status}
                </span>
              </div>
              <div className="text-[11px] font-mono text-text-low">
                {stats.words} words · {stats.readTime} min read · {formData.author}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border-dim bg-surface-100 text-xs font-mono text-text-high hover:border-accent-orange transition-colors"
            >
              <SlidersHorizontal size={14} />
              <span className="hidden sm:inline">SEO &amp; Settings</span>
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => handleSubmit("draft")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border-dim bg-surface-100 hover:bg-surface-200 text-xs font-bold text-text-high transition-colors disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              Save Draft
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => handleSubmit("published")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-orange hover:bg-accent-orange-hover text-xs font-bold text-white transition-colors shadow-lg shadow-accent-orange/20 disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <Rocket size={14} />}
              Publish
            </button>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="max-w-3xl mx-auto px-4 pt-6">
          <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl flex items-start gap-3">
            <XCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
            <div className="flex-grow">
              <div className="text-red-400 font-semibold text-xs mb-0.5">Could not save article</div>
              <p className="text-text-high text-xs">{error}</p>
            </div>
            <button type="button" onClick={() => setError(null)} className="text-text-low hover:text-white">
              <AlertCircle size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Centered LinkedIn-Style Article Writing Canvas */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* 16:9 Cover Banner */}
        <div className="rounded-2xl border border-dashed border-border-dim bg-surface-100/60 overflow-hidden">
          {formData.coverImage ? (
            <div className="relative aspect-video w-full group">
              <img
                src={formData.coverImage}
                alt="Article cover"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => coverFileRef.current?.click()}
                  className="px-4 py-2 rounded-lg bg-surface-100 text-text-high text-xs font-semibold border border-border-dim hover:border-accent-orange"
                >
                  Replace Image
                </button>
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, coverImage: "" }))}
                  className="px-4 py-2 rounded-lg bg-red-500/20 text-red-300 text-xs font-semibold border border-red-500/30"
                >
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 sm:p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-surface-200 border border-border-dim flex items-center justify-center mx-auto text-accent-neon">
                <ImageIcon size={22} />
              </div>
              <div>
                <h3 className="text-sm font-display font-semibold text-text-high">
                  Add a cover image to your article
                </h3>
                <p className="text-xs text-text-low mt-1">
                  Recommended 16:9 ratio (1280×720 or 1600×900). Upload a file or paste an image URL.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
                <button
                  type="button"
                  onClick={() => coverFileRef.current?.click()}
                  disabled={isUploadingCover}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-accent-orange hover:bg-accent-orange-hover text-xs font-bold text-white transition-colors"
                >
                  {isUploadingCover ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                  Upload Cover
                </button>
                <input
                  type="text"
                  placeholder="Or paste cover image URL (https://...)"
                  value={formData.coverImage}
                  onChange={(e) => setFormData((prev) => ({ ...prev, coverImage: e.target.value }))}
                  className="w-full flex-1 bg-obsidian border border-border-dim rounded-lg px-3.5 py-2.5 text-xs text-text-high focus:outline-none focus:border-accent-orange"
                />
              </div>
            </div>
          )}
          <input
            ref={coverFileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            onChange={handleCoverUpload}
          />
        </div>

        {/* Inline Title & Subtitle */}
        <div className="space-y-4">
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
            placeholder="Title"
            maxLength={120}
            className="w-full bg-transparent text-3xl sm:text-5xl font-display font-bold text-text-high placeholder:text-text-low/40 focus:outline-none tracking-tight"
          />
          <textarea
            rows={2}
            value={formData.shortDescription}
            onChange={(e) => setFormData((prev) => ({ ...prev, shortDescription: e.target.value }))}
            placeholder="Write a concise subtitle or takeaway (used for article cards & search snippets)..."
            maxLength={300}
            className="w-full bg-transparent text-base sm:text-lg text-text-low placeholder:text-text-low/40 focus:outline-none resize-none leading-relaxed border-l-2 border-border-dim pl-4"
          />
        </div>

        {/* Rich Text / Markdown TipTap Editor */}
        <TipTapEditor
          content={formData.content}
          onStatsChange={setStats}
          onChange={(json) => {
            contentRef.current = json;
            setFormData((prev) => ({ ...prev, content: json }));
          }}
        />
      </div>

      {/* Slide-Over SEO & Publishing Settings Drawer */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-surface-100 border-l border-border-dim h-full overflow-y-auto p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-border-dim">
              <h2 className="text-lg font-display font-bold text-text-high">
                SEO &amp; Publishing Settings
              </h2>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="p-1.5 rounded-lg text-text-low hover:text-text-high hover:bg-surface-200"
              >
                <X size={18} />
              </button>
            </div>

            {/* Live Google SERP Preview */}
            <div className="p-4 rounded-xl bg-obsidian border border-border-dim space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-accent-neon uppercase tracking-wider mb-2">
                <Search size={11} /> Google Search Preview
              </div>
              <div className="text-[11px] text-text-low truncate">
                {SITE_CONFIG.url}/blog/{formData.slug || "article-slug"}
              </div>
              <div className="text-sm font-semibold text-[#60A5FA] line-clamp-1">{serpTitle}</div>
              <div className="text-xs text-text-low line-clamp-2 leading-relaxed">{serpDesc}</div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-text-low mb-1.5">URL Slug</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
                  className="w-full bg-obsidian border border-border-dim rounded-lg px-3 py-2 text-xs font-mono text-text-high focus:outline-none focus:border-accent-orange"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-text-low mb-1.5">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full bg-obsidian border border-border-dim rounded-lg px-3 py-2 text-xs text-text-high focus:outline-none focus:border-accent-orange"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-text-low mb-1.5">Author</label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData((prev) => ({ ...prev, author: e.target.value }))}
                  className="w-full bg-obsidian border border-border-dim rounded-lg px-3 py-2 text-xs text-text-high focus:outline-none focus:border-accent-orange"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-text-low mb-1.5">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={formData.tags.join(", ")}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      tags: e.target.value
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean),
                    }))
                  }
                  placeholder="rpa, ai-automation, nextjs"
                  className="w-full bg-obsidian border border-border-dim rounded-lg px-3 py-2 text-xs text-text-high focus:outline-none focus:border-accent-orange"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-text-low mb-1.5">
                  <span>SEO Title</span>
                  <span>{formData.seoTitle.length}/70</span>
                </div>
                <input
                  type="text"
                  maxLength={70}
                  value={formData.seoTitle}
                  onChange={(e) => setFormData((prev) => ({ ...prev, seoTitle: e.target.value }))}
                  placeholder="Custom search headline (optional)"
                  className="w-full bg-obsidian border border-border-dim rounded-lg px-3 py-2 text-xs text-text-high focus:outline-none focus:border-accent-orange"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-text-low mb-1.5">
                  <span>SEO Meta Description</span>
                  <span>{formData.seoDescription.length}/160</span>
                </div>
                <textarea
                  rows={3}
                  maxLength={160}
                  value={formData.seoDescription}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, seoDescription: e.target.value }))
                  }
                  placeholder="Target search keywords naturally in 1–2 sentences..."
                  className="w-full bg-obsidian border border-border-dim rounded-lg px-3 py-2 text-xs text-text-high focus:outline-none focus:border-accent-orange resize-none"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs text-text-high pt-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, isFeatured: e.target.checked }))
                  }
                  className="rounded border-border-dim accent-accent-orange"
                />
                <span>Feature this article at the top of /blog</span>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
