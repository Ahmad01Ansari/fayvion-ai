"use client";

import { useState } from "react";
import { SessionProvider, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Lock, ArrowRight, Loader2, AlertCircle, ShieldCheck } from "lucide-react";
import { changeOwnPassword } from "@/app/actions/team";

function ChangePasswordInner({ email }: { email: string }) {
  const router = useRouter();
  const { update } = useSession();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");

      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");

      return;
    }

    setIsSubmitting(true);

    try {
      const res = await changeOwnPassword({ newPassword });

      if (!res.success) {
        setError(res.error || "Failed to update password.");
        setIsSubmitting(false);

        return;
      }

      await update({ mustChangePassword: false });
      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Failed to update password.");
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-obsidian flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-surface-100 border border-border-dim/50 rounded-2xl p-8 sm:p-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-accent-orange/15 border border-accent-orange/30 flex items-center justify-center text-accent-orange mx-auto mb-4">
            <ShieldCheck size={24} />
          </div>
          <h1 className="text-2xl font-display font-semibold text-text-high">
            Set Your Personal Password
          </h1>
          <p className="text-sm text-text-low mt-1.5">
            Signed in as <span className="text-text-high">{email}</span>. Please replace your default password before continuing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-text-low mb-2">New Password</label>
            <div className="relative">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-low/60"
                size={16}
              />
              <input
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full bg-obsidian border border-border-dim/60 rounded-xl pl-10 pr-4 py-3 text-sm text-text-high focus:outline-none focus:border-accent-orange"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-low mb-2">
              Confirm New Password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-low/60"
                size={16}
              />
              <input
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your new password"
                className="w-full bg-obsidian border border-border-dim/60 rounded-xl pl-10 pr-4 py-3 text-sm text-text-high focus:outline-none focus:border-accent-orange"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2.5 p-3.5 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-xs">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover disabled:opacity-60 text-white font-medium text-sm transition-colors flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Updating Password...
              </>
            ) : (
              <>
                Update Password & Continue
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}

export function ChangePasswordClient({ email }: { email: string }) {
  return (
    <SessionProvider>
      <ChangePasswordInner email={email} />
    </SessionProvider>
  );
}
