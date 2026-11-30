import { Container } from "@/components/ui/Container";
import { getBlogBySlug, incrementView } from "../../actions/blog";
import { notFound } from "next/navigation";
import Image from "next/image";
import TipTapRenderer from "@/components/blog/TipTapRenderer";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import { ArticleActions } from "@/components/blog/ArticleActions";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/constants/site";
import { Calendar, User, Clock, ArrowLeft, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

function extractHeadings(content: any): { text: string; level: number }[] {
  if (!content || !Array.isArray(content.content)) return [];
  const headings: { text: string; level: number }[] = [];
  for (const node of content.content) {
    if (node.type === "heading" && Array.isArray(node.content)) {
      const text = node.content.map((c: any) => c.text || "").join("").trim();
      if (text) headings.push({ text, level: node.attrs?.level || 2 });
    }
  }
  return headings;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data: blog } = await getBlogBySlug(slug);

  if (!blog) return { title: "Article Not Found" };

  const canonical = `${SITE_CONFIG.url}/blog/${blog.slug}`;
  const title = blog.seoTitle || blog.title;
  const description = blog.seoDescription || blog.shortDescription;

  return {
    title: `${title} | FAYVION AI`,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      publishedTime: blog.publishedAt || blog.createdAt,
      authors: [blog.author],
      images: [{ url: blog.ogImage || blog.coverImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [blog.ogImage || blog.coverImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data: blog } = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  await incrementView(slug);

  const articleUrl = `${SITE_CONFIG.url}/blog/${blog.slug}`;
  const headings = extractHeadings(blog.content);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: blog.seoTitle || blog.title,
    description: blog.seoDescription || blog.shortDescription,
    image: blog.ogImage || blog.coverImage,
    datePublished: blog.publishedAt || blog.createdAt,
    dateModified: blog.updatedAt || blog.createdAt,
    author: {
      "@type": "Organization",
      name: blog.author || "Fayvion AI Team",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    mainEntityOfPage: articleUrl,
  };

  return (
    <main className="bg-obsidian min-h-screen pt-32 pb-32">
      <JsonLd data={articleSchema} />
      <ReadingProgressBar />
      <Container>
        {/* Breadcrumbs */}
        <div className="flex items-center gap-3 mb-10">
          <Link
            href="/blog"
            className="flex items-center gap-2 text-xs font-mono text-text-low hover:text-accent-orange transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            All Articles
          </Link>
          <ChevronRight size={12} className="text-text-low opacity-40" />
          <span className="text-xs font-mono text-text-low truncate max-w-[240px]">
            {blog.category}
          </span>
        </div>

        {/* Article Header */}
        <div className="max-w-4xl mb-12">
          <span className="inline-block text-xs font-mono text-accent-neon uppercase tracking-widest border-l-2 border-accent-neon pl-3 mb-6">
            {blog.category}
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-text-high leading-[1.08] tracking-tight mb-6">
            {blog.title}
          </h1>

          <p className="text-lg sm:text-xl text-text-low leading-relaxed mb-10">
            {blog.shortDescription}
          </p>

          {/* Post Meta */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-8 border-t border-border-dim/40">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-200 border border-border-dim flex items-center justify-center text-accent-neon">
                <User size={17} />
              </div>
              <div>
                <div className="text-[10px] font-mono text-text-low uppercase tracking-wider">Author</div>
                <div className="text-sm font-display font-medium text-text-high">{blog.author}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-200 border border-border-dim flex items-center justify-center text-accent-orange">
                <Calendar size={17} />
              </div>
              <div>
                <div className="text-[10px] font-mono text-text-low uppercase tracking-wider">Published</div>
                <div className="text-sm font-display font-medium text-text-high">
                  {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString(undefined, {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-200 border border-border-dim flex items-center justify-center text-[#00F5D4]">
                <Clock size={17} />
              </div>
              <div>
                <div className="text-[10px] font-mono text-text-low uppercase tracking-wider">Read Time</div>
                <div className="text-sm font-display font-medium text-text-high">
                  {blog.readTime || 5} min read
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cover Image */}
        <div className="relative aspect-[16/9] max-w-5xl rounded-2xl border border-border-dim/40 mb-16 overflow-hidden shadow-2xl">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority
            className="object-cover"
          />
        </div>

        {/* Main Content + Sticky Rails */}
        <div className="grid lg:grid-cols-12 gap-12 relative">
          {/* Left Sticky Actions */}
          <div className="lg:col-span-1 hidden lg:block sticky top-28 h-fit">
            <ArticleActions title={blog.title} url={articleUrl} />
          </div>

          {/* Core Article Body */}
          <article className="lg:col-span-8">
            <TipTapRenderer content={blog.content} />

            {/* Mobile Actions */}
            <div className="lg:hidden mt-10 pt-6 border-t border-border-dim/40">
              <ArticleActions title={blog.title} url={articleUrl} />
            </div>

            {/* Contextual CTA */}
            <div className="mt-20 p-10 rounded-2xl border border-border-dim bg-surface-100/70 text-center">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-text-high mb-4">
                Need this built for your{" "}
                <span className="text-gradient-orange">organization?</span>
              </h3>
              <p className="text-sm font-mono text-text-low max-w-xl mx-auto mb-8">
                FAYVION AI builds intelligent automation (RPA), AI agents, full-stack web platforms, and Android apps tailored to your workflow.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-accent-orange hover:bg-accent-orange-hover text-white font-bold text-sm transition-colors shadow-lg shadow-accent-orange/20"
              >
                Start a Project <ArrowRight size={16} />
              </Link>
            </div>
          </article>

          {/* Right Sticky Table of Contents */}
          <aside className="lg:col-span-3 hidden xl:block sticky top-28 h-fit">
            <div className="bg-surface-100/80 border border-border-dim rounded-xl p-6">
              <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-accent-neon mb-4 pb-3 border-b border-border-dim/60">
                In This Article
              </h4>
              {headings.length > 0 ? (
                <ul className="space-y-2.5 text-xs font-mono text-text-low">
                  {headings.map((h, i) => (
                    <li key={i} className={h.level > 2 ? "pl-3 opacity-80" : "text-text-high"}>
                      {h.text}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs font-mono text-text-low leading-relaxed">
                  Read through the full engineering breakdown and practical takeaways.
                </p>
              )}
            </div>
          </aside>
        </div>
      </Container>
    </main>
  );
}
