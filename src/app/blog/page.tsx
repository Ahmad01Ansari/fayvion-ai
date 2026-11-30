import { Container } from "@/components/ui/Container";
import { getBlogs } from "../actions/blog";
import { InsightsHero } from "@/components/blog/InsightsHero";
import { FeaturedSpotlight } from "@/components/blog/FeaturedSpotlight";
import { InsightCard } from "@/components/blog/InsightCard";
import { CategoryNavigation } from "@/components/blog/CategoryNavigation";
import { InsightsSidebar } from "@/components/blog/InsightsSidebar";
import { ReadingStats } from "@/components/blog/ReadingStats";
import { NewsletterSection } from "@/components/blog/NewsletterSection";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Flame, TrendingUp, Award, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Engineering Insights | FAYVION AI Blog",
  description: "Advanced architectural blueprints, AI system deployment strategies, and modernization protocols.",
};

export default async function BlogPage(props: { searchParams: Promise<any> }) {
  const searchParams = await props.searchParams;
  const category = searchParams.category || "all";
  const query = searchParams.q || "";
  const sortBy = searchParams.sort === "popular" ? "popular" : "latest";

  const { data: allBlogs = [] } = await getBlogs({
    filter: { status: "published" },
    sort: { publishedAt: -1, createdAt: -1 },
  });

  // 1. Featured Blog
  const featuredBlog = allBlogs.find((b: any) => b.isFeatured) || allBlogs[0];

  // 2. Trending Blogs (Most Viewed)
  const trendingBlogs = [...allBlogs]
    .sort((a: any, b: any) => (b.views || 0) - (a.views || 0))
    .slice(0, 3);

  // 3. Real-time aggregated stats & popular tags from published blogs
  const totalViews = allBlogs.reduce((sum: number, b: any) => sum + (b.views || 0), 0);
  const categoriesCount = new Set(allBlogs.map((b: any) => b.category).filter(Boolean)).size;
  const parsedReadTimes = allBlogs.map((b: any) => {
    const match = String(b.readTime || "").match(/\d+/);
    return match ? Number(match[0]) : 5;
  });
  const avgReadTimeMinutes =
    parsedReadTimes.length > 0
      ? Math.max(1, Math.round(parsedReadTimes.reduce((a: number, b: number) => a + b, 0) / parsedReadTimes.length))
      : 0;

  const tagCounts = new Map<string, number>();
  for (const b of allBlogs) {
    for (const tag of b.tags || []) {
      const clean = String(tag).trim();
      if (clean) tagCounts.set(clean, (tagCounts.get(clean) || 0) + 1);
    }
  }
  const popularTags = Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([tag]) => tag);

  // 4. Filtered & Sorted Articles
  const excludeFeatured = category === "all" && !query && sortBy === "latest";
  const filteredBlogs = allBlogs
    .filter((blog: any) => {
      const matchesCategory = category === "all" || blog.category.toLowerCase().includes(category.toLowerCase());
      const q = query.toLowerCase();
      const matchesQuery = !q || 
        blog.title.toLowerCase().includes(q) || 
        blog.shortDescription.toLowerCase().includes(q) ||
        (blog.tags || []).some((t: string) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery && (!excludeFeatured || blog._id !== featuredBlog?._id);
    })
    .sort((a: any, b: any) => {
      if (sortBy === "popular") {
        return (b.views || 0) - (a.views || 0);
      }
      return new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime();
    });

  const buildSortHref = (nextSort: "latest" | "popular") => {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (query) params.set("q", query);
    if (nextSort === "popular") params.set("sort", "popular");
    const qs = params.toString();
    return qs ? `/blog?${qs}#latest` : "/blog#latest";
  };

  return (
    <main className="bg-obsidian min-h-screen">
      <ReadingProgressBar />
      
      {/* 1. Hero Section */}
      <InsightsHero topics={popularTags.slice(0, 5)} />

      {/* 2. Featured Article Section */}
      <ScrollReveal>
        {featuredBlog && <FeaturedSpotlight blog={featuredBlog} />}
      </ScrollReveal>

      <Container>
        {/* 3. Category Tabs */}
        <ScrollReveal>
          <CategoryNavigation activeCategory={category} />
        </ScrollReveal>

        <div className="grid lg:grid-cols-12 gap-16 pb-32">
          
          {/* Main Content: Latest Posts */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* Trending Quick View (Optional inline section) */}
            <div className="bg-surface-100/50 border border-white/5 p-8 rounded-3xl mb-20 relative overflow-hidden group">
               <div className="flex items-center justify-between mb-10">
                  <h3 className="text-sm font-mono text-accent-orange uppercase tracking-[0.3em] flex items-center gap-3">
                     <Flame size={16} /> Trending Articles
                  </h3>
                  <Link href="#latest" className="text-xs font-mono text-text-low hover:text-white transition-colors">
                     Latest ↓
                  </Link>
               </div>
               <div className="space-y-6">
                  {trendingBlogs.map((blog: any, i: number) => (
                    <Link key={blog._id} href={`/blog/${blog.slug}`} className="flex items-center gap-6 group/item py-4 border-b border-white/5 last:border-0">
                       <span className="text-2xl font-display font-bold text-white/15 group-hover/item:text-accent-orange transition-colors">
                          0{i + 1}
                       </span>
                       <div className="flex-grow">
                          <h4 className="text-sm font-bold text-white group-hover/item:text-accent-orange transition-colors line-clamp-1">
                             {blog.title}
                          </h4>
                          <span className="text-[10px] font-mono text-text-low uppercase tracking-widest mt-1 block">
                             {blog.category} · {blog.views || 0} views
                          </span>
                       </div>
                       <TrendingUp size={16} className="text-accent-orange opacity-0 group-hover/item:opacity-100 transition-opacity" />
                    </Link>
                  ))}
               </div>
            </div>

            {/* Latest / Most Viewed Grid */}
            <div id="latest" className="flex flex-wrap items-center justify-between gap-4 mb-12">
               <div className="flex items-center gap-4 flex-grow">
                 <h2 className="text-xs font-mono text-text-low uppercase tracking-[0.35em] whitespace-nowrap">
                    {sortBy === "popular" ? "Most Viewed Articles" : "Latest Articles"}
                 </h2>
                 <div className="h-[1px] flex-grow bg-white/5" />
               </div>
               <div className="inline-flex items-center rounded-lg border border-white/10 bg-surface-100/60 p-1">
                 <Link
                   href={buildSortHref("latest")}
                   scroll={false}
                   className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                     sortBy === "latest"
                       ? "bg-accent-orange text-white font-semibold"
                       : "text-text-low hover:text-white"
                   }`}
                 >
                   Latest
                 </Link>
                 <Link
                   href={buildSortHref("popular")}
                   scroll={false}
                   className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                     sortBy === "popular"
                       ? "bg-accent-orange text-white font-semibold"
                       : "text-text-low hover:text-white"
                   }`}
                 >
                   Most Viewed
                 </Link>
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {filteredBlogs.map((blog: any, i: number) => (
                <InsightCard key={blog._id} blog={blog} index={i} />
              ))}
            </div>

            {filteredBlogs.length === 0 && (
              <div className="py-24 text-center border border-white/5 bg-surface-100/50 rounded-3xl">
                <p className="text-text-low font-mono text-xs uppercase tracking-[0.25em]">
                   No published articles match this filter yet.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <InsightsSidebar popularTags={popularTags} />
          </div>
        </div>
      </Container>

      {/* 4. Real-Time Blog Metrics */}
      <ScrollReveal>
        <ReadingStats
          totalArticles={allBlogs.length}
          totalViews={totalViews}
          categoriesCount={categoriesCount}
          avgReadTimeMinutes={avgReadTimeMinutes}
        />
      </ScrollReveal>

      {/* 5. Editor's Picks (Special Layout) */}
      <section className="py-32 bg-surface-100/20 border-t border-white/5">
         <Container>
            <ScrollReveal>
               <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16 px-6">
                  <div className="max-w-xl">
                     <span className="text-[10px] font-mono text-accent-orange uppercase tracking-[0.4em] mb-4 block">Recommended Reading</span>
                     <h2 className="text-4xl md:text-5xl font-display font-medium text-white tracking-tighter leading-none">
                        Editor&apos;s <br/> 
                        <span className="text-accent-orange italic">Picks.</span>
                     </h2>
                  </div>
                  <p className="text-text-low font-mono text-xs max-w-sm mb-2 opacity-60">
                     Hand-picked engineering deep dives, case studies, and practical automation guides from our team.
                  </p>
               </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
               {allBlogs.slice(0, 3).map((blog: any, i: number) => (
                 <ScrollReveal key={blog._id}>
                   <Link href={`/blog/${blog.slug}`} className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 shadow-2xl block">
                      <Image 
                        src={blog.coverImage} 
                        alt={blog.title} 
                        fill 
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-1000 opacity-40 group-hover:opacity-70"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                      
                      <div className="absolute bottom-8 left-8 right-8">
                         <div className="w-12 h-1 bg-accent-orange mb-6 group-hover:w-full transition-all duration-700" />
                         <span className="text-[9px] font-mono text-accent-orange uppercase tracking-widest mb-4 block">Pick #{i+1}</span>
                         <h3 className="text-xl font-display font-medium text-white group-hover:text-accent-orange transition-colors leading-tight mb-4">
                            {blog.title}
                         </h3>
                         <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <span className="text-[10px] font-mono text-text-low uppercase">{blog.author}</span>
                            <Award size={14} className="text-accent-orange" />
                         </div>
                      </div>
                   </Link>
                 </ScrollReveal>
               ))}
            </div>
         </Container>
      </section>

      {/* 6. Newsletter Section */}
      <ScrollReveal>
        <NewsletterSection />
      </ScrollReveal>
      
    </main>
  );
}
