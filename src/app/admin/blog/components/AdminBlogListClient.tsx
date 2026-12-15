"use client";

import {
  Search,
  Edit3,
  Eye,
  Trash2,
  Loader2,
  FileText,
  Globe,
  FileArchive,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { deleteBlog, updateBlog } from "@/app/actions/blog";
import { useRouter } from "next/navigation";

interface AdminBlogListClientProps {
  blogs: any[];
}

export default function AdminBlogListClient({ blogs: initialBlogs }: AdminBlogListClientProps) {
  const router = useRouter();
  const [blogs, setBlogs] = useState(initialBlogs);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const filteredBlogs = blogs.filter((blog) => {
    const matchesStatus = statusFilter === "all" || blog.status === statusFilter;
    const q = searchTerm.toLowerCase();

    const matchesSearch =
      !q ||
      blog.title.toLowerCase().includes(q) ||
      blog.slug.toLowerCase().includes(q) ||
      blog.category.toLowerCase().includes(q);

    return matchesStatus && matchesSearch;
  });

  const handleToggleStatus = async (blog: any) => {
    const nextStatus = blog.status === "published" ? "draft" : "published";
    setTogglingId(blog._id);

    try {
      const result = await updateBlog(blog._id, { status: nextStatus });

      if (result.success) {
        setBlogs((prev) =>
          prev.map((b) => (b._id === blog._id ? { ...b, status: nextStatus } : b))
        );
        router.refresh();
      } else {
        alert(`Update failed: ${result.error}`);
      }
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This action cannot be undone.`)) {
      return;
    }

    setIsDeleting(id);

    try {
      const result = await deleteBlog(id);

      if (result.success) {
        setBlogs((prev) => prev.filter((b) => b._id !== id));
        router.refresh();
      } else {
        alert(`Delete failed: ${result.error}`);
      }
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setIsDeleting(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search & Status Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface-100 p-4 border border-border-dim/50 rounded-2xl">
        <div className="relative flex-grow">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-low/60"
            size={16}
          />
          <input
            type="text"
            placeholder="Search articles by title, slug, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-obsidian border border-border-dim/60 rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-high focus:outline-none focus:border-accent-orange transition-colors placeholder:text-text-low/40"
          />
        </div>

        <div className="inline-flex items-center rounded-xl border border-border-dim/60 bg-obsidian p-1 shrink-0">
          {(["all", "published", "draft"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                statusFilter === tab
                  ? "bg-accent-orange text-white"
                  : "text-text-low hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Table Listing */}
      <div className="overflow-x-auto bg-surface-100 border border-border-dim/50 rounded-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border-dim/40 bg-white/[0.02]">
              <th className="px-6 py-4 text-xs font-medium text-text-low">Article</th>
              <th className="px-6 py-4 text-xs font-medium text-text-low">Category</th>
              <th className="px-6 py-4 text-xs font-medium text-text-low">Status</th>
              <th className="px-6 py-4 text-xs font-medium text-text-low">Views</th>
              <th className="px-6 py-4 text-xs font-medium text-text-low">Date</th>
              <th className="px-6 py-4 text-xs font-medium text-text-low text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-dim/30">
            {filteredBlogs.map((blog: any) => (
              <tr key={blog._id} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4 max-w-md">
                  <Link
                    href={`/admin/blog/edit/${blog._id}`}
                    className="font-display font-medium text-text-high hover:text-accent-neon transition-colors line-clamp-1"
                  >
                    {blog.title}
                  </Link>
                  <div className="text-xs font-mono text-text-low/60 mt-0.5 truncate">
                    /blog/{blog.slug}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-xs text-text-low border border-border-dim/60 bg-obsidian px-2.5 py-1 rounded-lg">
                    {blog.category}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      blog.status === "published"
                        ? "bg-[#00F5D4]/10 text-[#00F5D4]"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        blog.status === "published" ? "bg-[#00F5D4]" : "bg-amber-400"
                      }`}
                    />
                    {blog.status === "published" ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-text-low whitespace-nowrap">
                  {blog.views || 0}
                </td>
                <td className="px-6 py-4 text-xs text-text-low whitespace-nowrap">
                  {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(blog)}
                      disabled={togglingId === blog._id}
                      className="p-2 rounded-lg text-text-low hover:text-accent-neon hover:bg-white/5 transition-colors disabled:opacity-50"
                      title={blog.status === "published" ? "Move to Draft" : "Publish"}
                    >
                      {togglingId === blog._id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : blog.status === "published" ? (
                        <FileArchive size={16} />
                      ) : (
                        <Globe size={16} />
                      )}
                    </button>
                    <Link
                      href={`/blog/${blog.slug}`}
                      target="_blank"
                      className="p-2 rounded-lg text-text-low hover:text-white hover:bg-white/5 transition-colors"
                      title="View Live Article"
                    >
                      <Eye size={16} />
                    </Link>
                    <Link
                      href={`/admin/blog/edit/${blog._id}`}
                      className="p-2 rounded-lg text-text-low hover:text-accent-orange hover:bg-white/5 transition-colors"
                      title="Edit Article"
                    >
                      <Edit3 size={16} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(blog._id, blog.title)}
                      disabled={isDeleting === blog._id}
                      className="p-2 rounded-lg text-text-low hover:text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50"
                      title="Delete Article"
                    >
                      {isDeleting === blog._id ? (
                        <Loader2 size={16} className="animate-spin text-red-400" />
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredBlogs.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-16 text-center text-text-low text-sm">
                  <div className="flex flex-col items-center gap-3">
                    <FileText size={28} className="text-text-low/40" />
                    <span>No articles match your current filter.</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
