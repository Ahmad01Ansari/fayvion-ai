"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import { PIPELINE_STAGES, getStageMeta } from "@/constants/lead-stages";
import { updateSubmissionStatus } from "@/app/actions/contact";

export function LeadStageStepper({
  id,
  currentStatus,
}: {
  id: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [updatingStage, setUpdatingStage] = useState<string | null>(null);

  const currentIndex = PIPELINE_STAGES.findIndex((s) => s.value === currentStatus);
  const currentMeta = getStageMeta(currentStatus);

  const handleStageClick = async (nextStage: string) => {
    if (nextStage === currentStatus || updatingStage) return;
    setUpdatingStage(nextStage);

    try {
      const res = await updateSubmissionStatus(id, nextStage);

      if (!res.success) {
        alert(res.error || "Failed to update lead stage");
      } else {
        router.refresh();
      }
    } finally {
      setUpdatingStage(null);
    }
  };

  return (
    <div className="bg-surface-100 border border-border-dim/50 rounded-2xl p-5 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-mono uppercase tracking-wider text-text-low">
            Lead Stage
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full border text-xs font-medium ${currentMeta.badgeClass}`}
          >
            {currentMeta.label}
          </span>
        </div>
        <span className="text-xs text-text-low">{currentMeta.description}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {PIPELINE_STAGES.map((stage, idx) => {
          const isCurrent = stage.value === currentStatus;
          const isCompleted = currentIndex > idx;
          const isLoading = updatingStage === stage.value;

          return (
            <button
              key={stage.value}
              type="button"
              onClick={() => handleStageClick(stage.value)}
              disabled={updatingStage !== null}
              className={`relative flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-medium transition-all ${
                isCurrent
                  ? "bg-accent-orange border-accent-orange text-white shadow-sm"
                  : isCompleted
                  ? "bg-[#00F5D4]/10 border-[#00F5D4]/30 text-[#00F5D4] hover:bg-[#00F5D4]/20"
                  : "bg-obsidian/60 border-border-dim/50 text-text-low hover:text-white hover:border-border-glow"
              }`}
            >
              {isLoading ? (
                <Loader2 size={13} className="animate-spin" />
              ) : isCompleted ? (
                <Check size={13} />
              ) : (
                <span className="text-[10px] opacity-60">{idx + 1}.</span>
              )}
              <span className="truncate">{stage.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
