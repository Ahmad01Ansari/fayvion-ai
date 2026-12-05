export default function AdminDashboardLoading() {
  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto space-y-8 animate-pulse">
      <div className="space-y-3">
        <div className="h-3 w-20 rounded bg-surface-200" />
        <div className="h-9 w-72 rounded-xl bg-surface-100" />
        <div className="h-4 w-96 max-w-full rounded bg-surface-100" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-32 rounded-2xl bg-surface-100 border border-border-dim/40" />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-72 rounded-2xl bg-surface-100 border border-border-dim/40" />
        <div className="h-72 rounded-2xl bg-surface-100 border border-border-dim/40" />
      </div>
    </div>
  );
}
