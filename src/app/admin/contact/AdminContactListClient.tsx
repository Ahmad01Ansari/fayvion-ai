"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import {
  Search,
  Eye,
  Trash2,
  Mail,
  Building2,
  Loader2,
  Inbox,
  ChevronLeft,
  ChevronRight,
  UserCheck,
} from "lucide-react";
import { assignLead, deleteSubmission } from "@/app/actions/contact";
import { LEAD_STAGES, getStageMeta } from "@/constants/lead-stages";

interface EmployeeOption {
  _id: string;
  name: string;
  email: string;
  isActive: boolean;
}

const PAGE_SIZE = 10;

export function AdminContactListClient({
  submissions: initialSubmissions,
  isAdmin = false,
  employees = [],
}: {
  submissions: any[];
  isAdmin?: boolean;
  employees?: EmployeeOption[];
}) {
  const router = useRouter();
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [assigningId, setAssigningId] = useState<string | null>(null);

  const getAssignedList = (item: any): Array<{ userId: string; name: string; email: string }> => {
    if (!item?.assignedTo) return [];

    return Array.isArray(item.assignedTo) ? item.assignedTo : [item.assignedTo];
  };

  const filtered = submissions.filter((item) => {
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const assignedList = getAssignedList(item);

    const matchesAssignee =
      !isAdmin ||
      assigneeFilter === "all" ||
      (assigneeFilter === "unassigned"
        ? assignedList.length === 0
        : assignedList.some((a) => a.userId === assigneeFilter));

    const q = searchTerm.toLowerCase();

    const matchesSearch =
      !q ||
      item.name?.toLowerCase().includes(q) ||
      item.email?.toLowerCase().includes(q) ||
      item.company?.toLowerCase().includes(q) ||
      item.service?.toLowerCase().includes(q);

    return matchesStatus && matchesAssignee && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleToggleAssign = async (contactId: string, employeeId: string) => {
    if (!employeeId) return;
    const target = submissions.find((s) => s._id === contactId);
    const currentIds = getAssignedList(target).map((a) => a.userId).filter(Boolean);

    const nextIds = currentIds.includes(employeeId)
      ? currentIds.filter((id) => id !== employeeId)
      : [...currentIds, employeeId];

    setAssigningId(contactId);

    try {
      const res = await assignLead(contactId, nextIds);

      if (res.success) {
        setSubmissions((prev) =>
          prev.map((item) =>
            item._id === contactId ? { ...item, assignedTo: res.assignedTo } : item
          )
        );
        router.refresh();
      } else {
        alert(res.error || "Failed to assign lead");
      }
    } finally {
      setAssigningId(null);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete inquiry from "${name}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingId(id);

    try {
      const res = await deleteSubmission(id);

      if (res.success) {
        setSubmissions((prev) => prev.filter((item) => item._id !== id));
        router.refresh();
      } else {
        alert(`Delete failed: ${res.error}`);
      }
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search, Assignee Filter & Stage Filter */}
      <div className="space-y-4 bg-surface-100 p-4 border border-border-dim/50 rounded-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-grow max-w-md">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-low/60"
              size={16}
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name, email, company, or service..."
              className="w-full bg-obsidian border border-border-dim/60 rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-high focus:outline-none focus:border-accent-orange transition-colors placeholder:text-text-low/40"
            />
          </div>

          {isAdmin && (
            <div className="flex items-center gap-2">
              <UserCheck size={15} className="text-accent-neon shrink-0" />
              <select
                value={assigneeFilter}
                onChange={(e) => {
                  setAssigneeFilter(e.target.value);
                  setPage(1);
                }}
                className="bg-obsidian border border-border-dim/60 rounded-xl px-3.5 py-2 text-xs text-text-high focus:outline-none focus:border-accent-orange"
              >
                <option value="all">All Assignees</option>
                <option value="unassigned">Unassigned Only</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>
                    {emp.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setStatusFilter("all");
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              statusFilter === "all"
                ? "bg-accent-orange text-white"
                : "bg-obsidian border border-border-dim/40 text-text-low hover:text-white"
            }`}
          >
            All Stages
          </button>
          {LEAD_STAGES.map((stage) => (
            <button
              key={stage.value}
              type="button"
              onClick={() => {
                setStatusFilter(stage.value);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === stage.value
                  ? "bg-accent-orange text-white"
                  : "bg-obsidian border border-border-dim/40 text-text-low hover:text-white"
              }`}
            >
              {stage.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface-100 border border-border-dim/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-dim/40 text-xs text-text-low bg-white/[0.02]">
                <th className="px-6 py-4 font-medium">Lead / Contact</th>
                <th className="px-6 py-4 font-medium">Service</th>
                <th className="px-6 py-4 font-medium">Lead Stage</th>
                {isAdmin && <th className="px-6 py-4 font-medium">Assigned To</th>}
                <th className="px-6 py-4 font-medium text-right">Received</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dim/30">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5} className="px-6 py-16 text-center text-text-low text-sm">
                    <div className="flex flex-col items-center gap-3">
                      <Inbox size={28} className="text-text-low/40" />
                      <span>
                        {isAdmin
                          ? "No leads match your current filter."
                          : "No leads assigned to you yet."}
                      </span>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map((item: any) => {
                  const stageMeta = getStageMeta(item.status);

                  return (
                    <tr key={item._id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4">
                        <Link
                          href={`/admin/contact/${item._id}`}
                          className="font-display font-medium text-text-high hover:text-accent-neon transition-colors block"
                        >
                          {item.name}
                        </Link>
                        <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-text-low">
                          <span className="inline-flex items-center gap-1">
                            <Mail size={12} className="text-accent-orange" />
                            {item.email}
                          </span>
                          {item.company && (
                            <span className="inline-flex items-center gap-1">
                              <Building2 size={12} />
                              {item.company}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-text-low capitalize whitespace-nowrap">
                        {item.service?.split("-").join(" ")}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${stageMeta.badgeClass}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full bg-current ${
                              item.status === "new" ? "animate-pulse" : ""
                            }`}
                          />
                          {stageMeta.label}
                        </span>
                      </td>
                      {isAdmin && (
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap items-center gap-1.5 max-w-[240px]">
                            {getAssignedList(item).map((emp) => (
                              <button
                                key={emp.userId}
                                type="button"
                                disabled={assigningId === item._id}
                                onClick={() => handleToggleAssign(item._id, emp.userId)}
                                title="Click to unassign"
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-orange/15 border border-accent-orange/30 text-[11px] text-text-high hover:bg-red-500/20 hover:border-red-500/40 transition-colors"
                              >
                                {emp.name} ×
                              </button>
                            ))}
                            <select
                              value=""
                              disabled={assigningId === item._id}
                              onChange={(e) => handleToggleAssign(item._id, e.target.value)}
                              className="bg-obsidian border border-border-dim/60 rounded-lg px-2 py-1 text-[11px] text-text-low focus:outline-none focus:border-accent-orange"
                            >
                              <option value="">+ Assign</option>
                              {employees
                                .filter(
                                  (e) =>
                                    e.isActive &&
                                    !getAssignedList(item).some((a) => a.userId === e._id)
                                )
                                .map((emp) => (
                                  <option key={emp._id} value={emp._id}>
                                    {emp.name}
                                  </option>
                                ))}
                            </select>
                            {assigningId === item._id && (
                              <Loader2 size={13} className="animate-spin text-accent-neon" />
                            )}
                          </div>
                        </td>
                      )}
                      <td className="px-6 py-4 text-right text-xs text-text-low whitespace-nowrap">
                        {format(new Date(item.createdAt), "MMM d, yyyy · HH:mm")}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <Link
                            href={`/admin/contact/${item._id}`}
                            className="p-2 rounded-lg text-text-low hover:text-accent-neon hover:bg-white/5 transition-colors"
                            title="Open Lead"
                          >
                            <Eye size={16} />
                          </Link>
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => handleDelete(item._id, item.name)}
                              disabled={deletingId === item._id}
                              className="p-2 rounded-lg text-text-low hover:text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50"
                              title="Delete Lead"
                            >
                              {deletingId === item._id ? (
                                <Loader2 size={16} className="animate-spin text-red-400" />
                              ) : (
                                <Trash2 size={16} />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-6 py-4 border-t border-border-dim/40 bg-white/[0.01] flex items-center justify-between text-xs text-text-low">
          <span>
            Showing {filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
            {Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length} leads
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              className="p-1.5 rounded-lg border border-border-dim/60 hover:text-white disabled:opacity-40 transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="px-2">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              className="p-1.5 rounded-lg border border-border-dim/60 hover:text-white disabled:opacity-40 transition-colors"
              aria-label="Next page"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
