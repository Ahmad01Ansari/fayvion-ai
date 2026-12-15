"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Archive, Trash2, Loader2 } from "lucide-react";
import { deleteSubmission, updateSubmissionStatus } from "@/app/actions/contact";

export function InquiryDetailActions({
  id,
  name,
  currentStatus,
  canDelete = false,
}: {
  id: string;
  name: string;
  currentStatus: string;
  canDelete?: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<"archive" | "delete" | null>(null);

  const handleArchive = async () => {
    setBusy("archive");

    try {
      const res = await updateSubmissionStatus(id, "spam");

      if (!res.success) throw new Error(res.error);
      router.refresh();
    } catch (err: any) {
      alert(`Failed to archive: ${err.message}`);
    } finally {
      setBusy(null);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Delete inquiry from "${name}"? This action cannot be undone.`)) {
      return;
    }

    setBusy("delete");

    try {
      const res = await deleteSubmission(id);

      if (!res.success) throw new Error(res.error);
      router.push("/admin/contact");
      router.refresh();
    } catch (err: any) {
      alert(`Failed to delete: ${err.message}`);
      setBusy(null);
    }
  };

  return (
    <div className="flex items-center gap-2">
      {currentStatus !== "spam" && (
        <button
          type="button"
          onClick={handleArchive}
          disabled={busy !== null}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border-dim/60 bg-surface-100 text-xs font-medium text-text-low hover:text-white hover:border-border-glow transition-colors disabled:opacity-50"
        >
          {busy === "archive" ? <Loader2 size={14} className="animate-spin" /> : <Archive size={14} />}
          Archive
        </button>
      )}
      {canDelete && (
        <button
          type="button"
          onClick={handleDelete}
          disabled={busy !== null}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-red-500/30 bg-red-500/10 text-xs font-medium text-red-400 hover:bg-red-500/20 transition-colors disabled:opacity-50"
        >
          {busy === "delete" ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
          Delete
        </button>
      )}
    </div>
  );
}
