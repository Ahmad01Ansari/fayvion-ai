"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserCheck, Loader2, Check } from "lucide-react";
import { assignLead } from "@/app/actions/contact";

export interface EmployeeOption {
  _id: string;
  name: string;
  email: string;
  isActive: boolean;
}

export function LeadAssignSelect({
  contactId,
  assignedUserIds,
  employees,
}: {
  contactId: string;
  assignedUserIds: string[];
  employees: EmployeeOption[];
}) {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>(assignedUserIds);
  const [isSaving, setIsSaving] = useState(false);

  const activeEmployees = employees.filter((e) => e.isActive);

  const toggleEmployee = async (empId: string) => {
    if (isSaving) return;
    const prev = selectedIds;

    const next = prev.includes(empId)
      ? prev.filter((id) => id !== empId)
      : [...prev, empId];

    setSelectedIds(next);
    setIsSaving(true);

    try {
      const res = await assignLead(contactId, next);

      if (!res.success) {
        alert(res.error || "Failed to update lead assignment");
        setSelectedIds(prev);
      } else {
        router.refresh();
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-mono uppercase tracking-wider text-text-low flex items-center gap-2">
          <UserCheck size={14} className="text-accent-neon" />
          Assigned Employees ({selectedIds.length})
        </h3>
        {isSaving && <Loader2 size={14} className="animate-spin text-accent-neon" />}
      </div>

      {activeEmployees.length === 0 ? (
        <p className="text-xs text-text-low">No active employees in Team yet.</p>
      ) : (
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {activeEmployees.map((emp) => {
            const checked = selectedIds.includes(emp._id);

            return (
              <button
                key={emp._id}
                type="button"
                disabled={isSaving}
                onClick={() => toggleEmployee(emp._id)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all ${
                  checked
                    ? "bg-accent-orange/15 border-accent-orange/50 text-text-high"
                    : "bg-obsidian/60 border-border-dim/50 text-text-low hover:text-white hover:border-border-glow"
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium truncate">{emp.name}</div>
                  <div className="text-[11px] opacity-70 truncate">{emp.email}</div>
                </div>
                <div
                  className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                    checked
                      ? "bg-accent-orange border-accent-orange text-white"
                      : "border-border-dim/60"
                  }`}
                >
                  {checked && <Check size={11} />}
                </div>
              </button>
            );
          })}
        </div>
      )}

      <p className="text-xs text-text-low/70">
        Only checked employees (and Admin) can view and reply to this lead.
      </p>
    </div>
  );
}
