"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import {
  UserPlus,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Power,
  RefreshCw,
  ShieldCheck,
  Clock,
} from "lucide-react";
import {
  createEmployeeAccount,
  toggleEmployeeActive,
  deleteEmployeeAccount,
} from "@/app/actions/team";

interface TeamMember {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "employee";
  mustChangePassword: boolean;
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
}

function generateClientPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$";
  let out = "";

  for (let i = 0; i < 12; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }

  return out;
}

export function TeamManagementClient({
  initialMembers,
}: {
  initialMembers: TeamMember[];
}) {
  const router = useRouter();
  const [members, setMembers] = useState<TeamMember[]>(initialMembers);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tempPassword, setTempPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isCreating) return;

    setIsCreating(true);
    setFeedback(null);

    try {
      const res = await createEmployeeAccount({ name, email, tempPassword });

      if (!res.success) {
        setFeedback({ type: "error", text: res.error || "Could not create account" });
      } else {
        setFeedback({
          type: res.emailSent ? "success" : "error",
          text: res.emailSent
            ? `Account created and onboarding email sent to ${email}.`
            : `Account created, but email failed: ${res.emailError || "Check SMTP config"}`,
        });
        setName("");
        setEmail("");
        setTempPassword("");
        router.refresh();
      }
    } catch (err: any) {
      setFeedback({ type: "error", text: err.message || "Failed to create account" });
    } finally {
      setIsCreating(false);
    }
  };

  const handleToggleActive = async (member: TeamMember) => {
    const nextActive = !member.isActive;
    setBusyId(member._id);

    try {
      const res = await toggleEmployeeActive(member._id, nextActive);

      if (res.success) {
        setMembers((prev) =>
          prev.map((m) => (m._id === member._id ? { ...m, isActive: nextActive } : m))
        );
        router.refresh();
      } else {
        alert(res.error || "Update failed");
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (member: TeamMember) => {
    if (!confirm(`Delete employee account "${member.name}" (${member.email})? This cannot be undone.`)) {
      return;
    }

    setBusyId(member._id);

    try {
      const res = await deleteEmployeeAccount(member._id);

      if (res.success) {
        setMembers((prev) => prev.filter((m) => m._id !== member._id));
        router.refresh();
      } else {
        alert(res.error || "Delete failed");
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Create Employee Card */}
      <form
        onSubmit={handleCreate}
        className="bg-surface-100 border border-border-dim/50 rounded-2xl p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-center gap-2.5">
          <UserPlus size={18} className="text-accent-neon" />
          <h2 className="text-lg font-display font-semibold text-text-high">
            Create Employee Account
          </h2>
        </div>
        <p className="text-xs text-text-low">
          Enter the employee&apos;s personal or work email and a default password. They will receive an email with the login link and will be required to set their own password on first login.
        </p>

        {feedback && (
          <div
            className={`px-4 py-3 rounded-xl text-xs flex items-center gap-2 border ${
              feedback.type === "success"
                ? "bg-[#00F5D4]/10 border-[#00F5D4]/30 text-[#00F5D4]"
                : "bg-red-500/10 border-red-500/30 text-red-400"
            }`}
          >
            {feedback.type === "success" ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-text-low mb-1.5">Full Name</label>
            <div className="relative">
              <User
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-low/60"
              />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full bg-obsidian border border-border-dim/60 rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-high focus:outline-none focus:border-accent-orange"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-low mb-1.5">
              Personal or Work Email
            </label>
            <div className="relative">
              <Mail
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-low/60"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="employee@gmail.com"
                className="w-full bg-obsidian border border-border-dim/60 rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-high focus:outline-none focus:border-accent-orange"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-medium text-text-low">Default Password</label>
              <button
                type="button"
                onClick={() => {
                  setTempPassword(generateClientPassword());
                  setShowPassword(true);
                }}
                className="inline-flex items-center gap-1 text-[11px] text-accent-neon hover:text-white transition-colors"
              >
                <RefreshCw size={11} /> Generate
              </button>
            </div>
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-low/60"
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={tempPassword}
                onChange={(e) => setTempPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full bg-obsidian border border-border-dim/60 rounded-xl pl-10 pr-10 py-2.5 text-sm text-text-high focus:outline-none focus:border-accent-orange"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-low hover:text-white"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isCreating}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover disabled:opacity-50 text-white text-sm font-medium transition-colors"
          >
            {isCreating ? <Loader2 size={15} className="animate-spin" /> : <UserPlus size={15} />}
            {isCreating ? "Creating & Sending Invite..." : "Create Account & Send Email"}
          </button>
        </div>
      </form>

      {/* Employees Table */}
      <div className="bg-surface-100 border border-border-dim/50 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border-dim/40 flex items-center justify-between">
          <h3 className="text-base font-display font-semibold text-text-high">
            Team Accounts ({members.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-dim/40 text-xs text-text-low bg-white/[0.02]">
                <th className="px-6 py-4 font-medium">Employee</th>
                <th className="px-6 py-4 font-medium">Password Setup</th>
                <th className="px-6 py-4 font-medium">Account Status</th>
                <th className="px-6 py-4 font-medium">Last Login</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dim/30">
              {members.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-text-low">
                    No employee accounts created yet.
                  </td>
                </tr>
              ) : (
                members.map((member) => (
                  <tr key={member._id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-text-high">{member.name}</div>
                      <div className="text-xs text-text-low">{member.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {member.mustChangePassword ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-amber-500/10 text-amber-400">
                          <Clock size={12} /> Pending First Login
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-[#00F5D4]/10 text-[#00F5D4]">
                          <ShieldCheck size={12} /> Password Updated
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                          member.isActive
                            ? "bg-accent-neon/10 text-accent-neon"
                            : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        {member.isActive ? "Active" : "Deactivated"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-text-low whitespace-nowrap">
                      {member.lastLoginAt
                        ? format(new Date(member.lastLoginAt), "MMM d, yyyy · HH:mm")
                        : "Never"}
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleActive(member)}
                          disabled={busyId === member._id}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors disabled:opacity-50 ${
                            member.isActive
                              ? "border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
                              : "border-[#00F5D4]/30 text-[#00F5D4] hover:bg-[#00F5D4]/10"
                          }`}
                        >
                          <Power size={13} />
                          {member.isActive ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(member)}
                          disabled={busyId === member._id}
                          className="p-2 rounded-lg text-text-low hover:text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50"
                          title="Delete Account"
                        >
                          {busyId === member._id ? (
                            <Loader2 size={15} className="animate-spin text-red-400" />
                          ) : (
                            <Trash2 size={15} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
