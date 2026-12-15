"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { updateSubmissionStatus } from "@/app/actions/contact";
import { LEAD_STAGES, getStageMeta } from "@/constants/lead-stages";

export function StatusActions({ id, currentStatus }: { id: string; currentStatus: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const current = getStageMeta(currentStatus);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (e.target instanceof Node && containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleStatusUpdate = async (newStatus: string) => {
    setOpen(false);

    if (newStatus === currentStatus) return;

    setIsUpdating(true);

    try {
      const result = await updateSubmissionStatus(id, newStatus);

      if (!result.success) throw new Error(result.error);
      router.refresh();
    } catch (error: any) {
      alert("Failed to update stage: " + error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        disabled={isUpdating}
        onClick={() => setOpen((v) => !v)}
        className="min-w-[170px] px-4 py-2 rounded-xl border border-border-dim/60 bg-surface-100 hover:bg-white/5 text-text-high transition-all flex items-center justify-between gap-2 disabled:opacity-50"
      >
        {isUpdating ? (
          <Loader2 className="w-4 h-4 animate-spin text-accent-neon mx-auto" />
        ) : (
          <>
            <span className="text-xs font-medium">{current.label}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 opacity-60 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-52 rounded-xl border border-border-dim/60 bg-surface-100 shadow-2xl p-1.5 z-50">
          {LEAD_STAGES.map((stage) => (
            <button
              key={stage.value}
              type="button"
              onClick={() => handleStatusUpdate(stage.value)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs font-medium text-text-low hover:text-white hover:bg-white/5 transition-colors"
            >
              <span>{stage.label}</span>
              {currentStatus === stage.value && <Check className="w-3.5 h-3.5 text-accent-neon" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
