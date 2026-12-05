import { Container } from "@/components/ui/Container";

export default function BlogArticleLoading() {
  return (
    <main className="bg-obsidian min-h-screen pt-32 pb-24">
      <Container className="max-w-5xl animate-pulse">
        <div className="space-y-4 mb-10">
          <div className="h-3 w-28 rounded-full bg-surface-200" />
          <div className="h-12 w-4/5 rounded-2xl bg-surface-100" />
          <div className="h-5 w-2/3 rounded-xl bg-surface-100" />
        </div>

        <div className="aspect-video w-full rounded-3xl bg-surface-100 border border-white/5 mb-12" />

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-4">
            <div className="h-4 w-full rounded bg-surface-100" />
            <div className="h-4 w-11/12 rounded bg-surface-100" />
            <div className="h-4 w-10/12 rounded bg-surface-100" />
            <div className="h-7 w-1/2 rounded bg-surface-200 mt-8" />
            <div className="h-4 w-full rounded bg-surface-100" />
            <div className="h-4 w-5/6 rounded bg-surface-100" />
          </div>
          <div className="lg:col-span-4">
            <div className="h-64 rounded-2xl bg-surface-100 border border-white/5" />
          </div>
        </div>
      </Container>
    </main>
  );
}
