"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Plus, Save, Trash2, Upload } from "lucide-react";
import { Project } from "@/types";
import { createPortfolioProject, updatePortfolioProject } from "@/app/actions/portfolio";

interface PortfolioFormClientProps {
  mode: "create" | "edit";
  initialData?: Project;
}

export default function PortfolioFormClient({ mode, initialData }: PortfolioFormClientProps) {
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [category, setCategory] = useState(initialData?.category || "AI & Agents");
  const [client, setClient] = useState(initialData?.client || "FAYVION AI Product Lab");
  const [industry, setIndustry] = useState(initialData?.industry || initialData?.category || "AI & Agents");

  const [publishStatus, setPublishStatus] = useState<"published" | "draft">(
    initialData?.publishStatus || "published"
  );

  const [order, setOrder] = useState<number>(initialData?.order ?? 10);
  const [featured, setFeatured] = useState<boolean>(Boolean(initialData?.featured));

  const [description, setDescription] = useState(initialData?.description || "");
  const [longDescription] = useState(initialData?.longDescription || "");

  const [realWorldProblem, setRealWorldProblem] = useState(
    initialData?.realWorldProblem || initialData?.challenge || ""
  );

  const [solution, setSolution] = useState(initialData?.solution || "");

  const [capabilitiesText, setCapabilitiesText] = useState(
    (initialData?.capabilities || initialData?.goals || []).join("\n")
  );

  const [techStackText, setTechStackText] = useState((initialData?.techStack || []).join(", "));

  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || "");
  const [screenshots, setScreenshots] = useState<string[]>(initialData?.screenshots || []);

  const [slideshowCaptions, setSlideshowCaptions] = useState<string[]>(
    initialData?.slideshowCaptions || []
  );

  const [video, setVideo] = useState(initialData?.video || "");
  const [pdfUrl, setPdfUrl] = useState(initialData?.pdfUrl || "");
  const [liveUrl, setLiveUrl] = useState(initialData?.liveUrl || "");

  const [metrics, setMetrics] = useState<{ label: string; value: string }[]>(
    initialData?.metrics && initialData.metrics.length > 0
      ? initialData.metrics
      : [
          { label: "Efficiency", value: "5x" },
          { label: "Accuracy", value: "99%" },
          { label: "Uptime", value: "24/7" },
        ]
  );

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleUploadImage = async (
    file: File,
    target: "thumbnail" | "slide"
  ) => {
    setUploading(true);
    setError("");

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || "Upload failed");
      }

      if (target === "thumbnail") {
        setThumbnail(data.url);
      } else {
        setScreenshots((prev) => [...prev, data.url]);
        setSlideshowCaptions((prev) => [...prev, file.name.replace(/\.[^/.]+$/, "")]);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const capabilities = capabilitiesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const techStack = techStackText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const cleanSlides = screenshots.map((s) => s.trim()).filter(Boolean);
    const finalThumbnail = thumbnail.trim() || cleanSlides[0] || "";

    if (!finalThumbnail) {
      setError("Please upload or provide at least a thumbnail or screenshot URL.");
      setSaving(false);

      return;
    }

    const payload: Partial<Project> = {
      title: title.trim(),
      slug:
        slug.trim() ||
        title
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
      category: category.trim(),
      industry: industry.trim() || category.trim(),
      client: client.trim() || "FAYVION AI",
      publishStatus,
      order: Number(order) || 0,
      featured,
      status: featured ? "Featured" : "Active",
      description: description.trim(),
      longDescription: longDescription.trim() || description.trim(),
      realWorldProblem: realWorldProblem.trim(),
      challenge: realWorldProblem.trim() || description.trim(),
      solution: solution.trim() || description.trim(),
      capabilities,
      goals: capabilities,
      services: [category.trim()],
      techStack,
      thumbnail: finalThumbnail,
      screenshots: cleanSlides.length > 0 ? cleanSlides : [finalThumbnail],
      slideshowCaptions,
      video: video.trim(),
      pdfUrl: pdfUrl.trim(),
      liveUrl: liveUrl.trim(),
      metrics: metrics.filter((m) => m.label.trim() && m.value.trim()),
      results: metrics
        .filter((m) => m.label.trim() && m.value.trim())
        .map((m) => `${m.value} ${m.label}`)
        .join(" | "),
      process:
        initialData?.process && initialData.process.length > 0
          ? initialData.process
          : [
              { step: "Discovery & Architecture", description: realWorldProblem.trim() || description.trim() },
              { step: "Core System Build", description: capabilities[0] || solution.trim() || description.trim() },
              { step: "Production Rollout", description: capabilities[1] || "Deployed with telemetry & SLA monitoring." },
            ],
      timeline: initialData?.timeline || "Production",
    };

    const res =
      mode === "create"
        ? await createPortfolioProject(payload)
        : await updatePortfolioProject(String(initialData?._id), payload);

    setSaving(false);

    if (!res.success) {
      setError(res.error || "Failed to save portfolio project");

      return;
    }

    router.push("/admin/portfolio");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/admin/portfolio"
          className="inline-flex items-center gap-2 text-xs text-text-low hover:text-accent-neon transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Portfolio
        </Link>

        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover text-white font-medium text-sm transition-colors disabled:opacity-50 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{mode === "create" ? "Publish Project" : "Save Changes"}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Core Identity */}
      <div className="bg-surface-100 border border-border-dim/60 rounded-2xl p-6 space-y-5">
        <h2 className="text-lg font-display font-semibold text-text-high">Project &amp; Domain</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-mono text-text-low mb-1.5">Project Title *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. JobPilot: AI Job Matching & Application Automation"
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high focus:outline-none focus:border-accent-orange"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-text-low mb-1.5">URL Slug</label>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="auto-generated-from-title"
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high focus:outline-none focus:border-accent-orange"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-text-low mb-1.5">Domain / Category *</label>
            <input
              required
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setIndustry(e.target.value);
              }}
              placeholder="e.g. E-Commerce & Retail"
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high focus:outline-none focus:border-accent-orange"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-text-low mb-1.5">Client / Initiative</label>
            <input
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high focus:outline-none focus:border-accent-orange"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-text-low mb-1.5">Visibility</label>
            <select
              value={publishStatus}
              onChange={(e) => setPublishStatus(e.target.value === "draft" ? "draft" : "published")}
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high focus:outline-none focus:border-accent-orange"
            >
              <option value="published">Published</option>
              <option value="draft">Draft (Hidden)</option>
            </select>
          </div>

          <div className="flex items-center gap-6 pt-5">
            <div className="flex-1">
              <label className="block text-xs font-mono text-text-low mb-1.5">Display Order</label>
              <input
                type="number"
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-sm text-text-high cursor-pointer pt-5">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="rounded border-border-dim"
              />
              Featured
            </label>
          </div>
        </div>
      </div>

      {/* Functionality & Problem Solved */}
      <div className="bg-surface-100 border border-border-dim/60 rounded-2xl p-6 space-y-5">
        <h2 className="text-lg font-display font-semibold text-text-high">
          Functionality &amp; Real-World Problem
        </h2>

        <div>
          <label className="block text-xs font-mono text-text-low mb-1.5">Short Summary *</label>
          <textarea
            required
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high focus:outline-none focus:border-accent-orange"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-text-low mb-1.5">
            Real-World Problem Solved *
          </label>
          <textarea
            required
            rows={2}
            value={realWorldProblem}
            onChange={(e) => setRealWorldProblem(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high focus:outline-none focus:border-accent-orange"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-text-low mb-1.5">
            Core Capabilities (one per line)
          </label>
          <textarea
            rows={4}
            value={capabilitiesText}
            onChange={(e) => setCapabilitiesText(e.target.value)}
            placeholder="Automated multi-portal job discovery&#10;Structured resume extraction"
            className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high font-mono focus:outline-none focus:border-accent-orange"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-mono text-text-low mb-1.5">
              Tech Stack (comma separated)
            </label>
            <input
              value={techStackText}
              onChange={(e) => setTechStackText(e.target.value)}
              placeholder="Next.js, TypeScript, Python, MongoDB"
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high focus:outline-none focus:border-accent-orange"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-text-low mb-1.5">Solution Overview</label>
            <input
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high focus:outline-none focus:border-accent-orange"
            />
          </div>
        </div>
      </div>

      {/* Artifacts & Media Resources */}
      <div className="bg-surface-100 border border-border-dim/60 rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-display font-semibold text-text-high">
            Artifacts &amp; Media Resources
          </h2>
          {uploading && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent-neon">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Uploading to Cloudinary...
            </span>
          )}
        </div>

        {/* Cover Thumbnail */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-9">
            <label className="block text-xs font-mono text-text-low mb-1.5">Cover Thumbnail URL</label>
            <input
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder="https://res.cloudinary.com/..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high"
            />
          </div>
          <label className="md:col-span-3 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border-dim bg-obsidian hover:border-accent-orange text-xs font-mono text-text-high cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Cover</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];

                if (f) handleUploadImage(f, "thumbnail");
              }}
            />
          </label>
        </div>

        {/* Slideshow Screenshots */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono text-text-low">
              Slideshow Screenshots ({screenshots.length})
            </label>
            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-orange/15 border border-accent-orange/40 text-xs font-mono text-accent-orange hover:bg-accent-orange hover:text-white cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Slide</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];

                    if (f) handleUploadImage(f, "slide");
                  }}
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  setScreenshots((prev) => [...prev, ""]);
                  setSlideshowCaptions((prev) => [...prev, ""]);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border-dim text-xs font-mono text-text-low hover:text-text-high cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add URL</span>
              </button>
            </div>
          </div>

          {screenshots.map((url, idx) => (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
              <input
                value={url}
                onChange={(e) => {
                  const next = [...screenshots];
                  next[idx] = e.target.value;
                  setScreenshots(next);
                }}
                placeholder="Screenshot image URL"
                className="md:col-span-6 px-3 py-2 rounded-lg bg-obsidian border border-border-dim text-xs text-text-high"
              />
              <input
                value={slideshowCaptions[idx] || ""}
                onChange={(e) => {
                  const next = [...slideshowCaptions];
                  next[idx] = e.target.value;
                  setSlideshowCaptions(next);
                }}
                placeholder="Slide caption (optional)"
                className="md:col-span-5 px-3 py-2 rounded-lg bg-obsidian border border-border-dim text-xs text-text-high"
              />
              <button
                type="button"
                onClick={() => {
                  setScreenshots((prev) => prev.filter((_, i) => i !== idx));
                  setSlideshowCaptions((prev) => prev.filter((_, i) => i !== idx));
                }}
                className="md:col-span-1 p-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/15 flex justify-center cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Video, PDF & Live URL */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-mono text-text-low mb-1.5">
              Demo Video URL (YouTube / Loom / MP4)
            </label>
            <input
              value={video}
              onChange={(e) => setVideo(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-text-low mb-1.5">
              PDF Brief URL
            </label>
            <input
              value={pdfUrl}
              onChange={(e) => setPdfUrl(e.target.value)}
              placeholder="/docs/portfolio/project.pdf"
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-text-low mb-1.5">
              Live Demo URL (Optional)
            </label>
            <input
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-border-dim text-sm text-text-high"
            />
          </div>
        </div>
      </div>

      {/* Impact Metrics */}
      <div className="bg-surface-100 border border-border-dim/60 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-display font-semibold text-text-high">Impact Metrics</h2>
          <button
            type="button"
            onClick={() => setMetrics((prev) => [...prev, { label: "", value: "" }])}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border-dim text-xs font-mono text-text-low hover:text-text-high cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Metric</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {metrics.map((m, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-obsidian border border-border-dim space-y-2">
              <input
                value={m.value}
                onChange={(e) => {
                  const next = [...metrics];
                  next[idx] = { ...next[idx], value: e.target.value };
                  setMetrics(next);
                }}
                placeholder="Value (e.g. 85%)"
                className="w-full px-3 py-1.5 rounded-lg bg-surface-100 border border-border-dim text-sm text-text-high font-bold"
              />
              <input
                value={m.label}
                onChange={(e) => {
                  const next = [...metrics];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setMetrics(next);
                }}
                placeholder="Label (e.g. Time Saved)"
                className="w-full px-3 py-1.5 rounded-lg bg-surface-100 border border-border-dim text-xs text-text-low"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
