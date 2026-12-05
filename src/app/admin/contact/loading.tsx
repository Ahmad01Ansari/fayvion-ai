export default function AdminContactLoading() {
  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto space-y-8 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-56 rounded-xl bg-surface-100" />
        <div className="h-4 w-96 max-w-full rounded bg-surface-100" />
      </div>

      <div className="h-28 rounded-2xl bg-surface-100 border border-border-dim/40" />
      <div className="h-96 rounded-2xl bg-surface-100 border border-border-dim/40" />
    </div>
  );
}
