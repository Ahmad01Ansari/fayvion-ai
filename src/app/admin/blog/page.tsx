import { FileText, CheckCircle2, Clock, Plus, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getBlogs } from "../../actions/blog";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminBlogListClient from "./components/AdminBlogListClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog Articles | FAYVION AI Admin",
};

export default async function AdminBlogPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  const { data: blogs = [] } = await getBlogs({
    sort: { publishedAt: -1, createdAt: -1 },
  });

  const totalBlogs = blogs.length;
  const publishedBlogs = blogs.filter((b: any) => b.status === "published").length;
  const draftBlogs = blogs.filter((b: any) => b.status === "draft").length;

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
              Blog Articles
            </h1>
            <p className="text-sm text-text-low mt-1">
              Create, edit, publish, and manage FAYVION AI engineering articles.
            </p>
          </div>

          <Link
            href="/admin/blog/create"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent-orange hover:bg-accent-orange-hover text-white font-medium text-sm transition-colors shrink-0"
          >
            <Plus size={16} />
            Write New Article
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-text-low font-medium">Total Articles</span>
            <FileText className="text-accent-orange" size={18} />
          </div>
          <span className="text-3xl font-display font-bold text-text-high">{totalBlogs}</span>
        </div>

        <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-text-low font-medium">Published Live</span>
            <CheckCircle2 className="text-[#00F5D4]" size={18} />
          </div>
          <span className="text-3xl font-display font-bold text-text-high">{publishedBlogs}</span>
        </div>

        <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-text-low font-medium">Drafts</span>
            <Clock className="text-amber-400" size={18} />
          </div>
          <span className="text-3xl font-display font-bold text-text-high">{draftBlogs}</span>
        </div>
      </div>

      {/* Blog Table Listing & Actions */}
      <AdminBlogListClient blogs={blogs} />
    </div>
  );
}
