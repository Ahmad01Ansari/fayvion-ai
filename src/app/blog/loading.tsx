import { Container } from "@/components/ui/Container";

export default function BlogLoading() {
  return (
    <main className="bg-obsidian min-h-screen pt-32 pb-24">
      <Container>
        {/* Hero Skeleton */}
        <div className="max-w-3xl space-y-5 mb-16 animate-pulse">
          <div className="h-3 w-32 rounded-full bg-surface-200" />
          <div className="h-14 w-3/4 rounded-2xl bg-surface-100" />
          <div className="h-5 w-2/3 rounded-xl bg-surface-100" />
          <div className="h-12 w-full max-w-xl rounded-full bg-surface-100 mt-6" />
        </div>

        {/* Featured Card Skeleton */}
        <div className="h-[340px] w-full rounded-3xl bg-surface-100 border border-white/5 mb-16 animate-pulse" />

        {/* Articles Grid + Sidebar Skeleton */}
        <div className="grid lg:grid-cols-12 gap-12 animate-pulse">
          <div className="lg:col-span-8 grid md:grid-cols-2 gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-surface-100 border border-white/5 overflow-hidden"
              >
                <div className="aspect-video bg-surface-200/60" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-24 rounded bg-surface-200" />
                  <div className="h-6 w-5/6 rounded bg-surface-200" />
                  <div className="h-4 w-full rounded bg-surface-200/70" />
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="h-52 rounded-2xl bg-surface-100 border border-white/5" />
            <div className="h-56 rounded-2xl bg-surface-100 border border-white/5" />
          </div>
        </div>
      </Container>
    </main>
  );
}
