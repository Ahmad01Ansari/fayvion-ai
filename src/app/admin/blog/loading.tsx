export default function AdminBlogLoading() {
  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto space-y-8 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-8 w-48 rounded-xl bg-surface-100" />
          <div className="h-4 w-80 rounded bg-surface-100" />
        </div>
        <div className="h-11 w-40 rounded-xl bg-surface-200" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-surface-100 border border-border-dim/40" />
        ))}
      </div>

      <div className="h-96 rounded-2xl bg-surface-100 border border-border-dim/40" />
    </div>
  );
}
