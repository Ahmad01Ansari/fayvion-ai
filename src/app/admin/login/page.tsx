"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, Loader2, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid email or password. Please try again.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Unable to reach authentication server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-obsidian flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent-orange/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-md bg-surface-100 border border-border-dim/50 rounded-2xl p-8 sm:p-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00F5D4] via-[#287BFF] to-[#6D28D9] flex items-center justify-center text-white font-display font-bold text-lg mx-auto mb-4 shadow-lg">
            F
          </div>
          <h1 className="text-2xl font-display font-semibold text-text-high tracking-tight">
            FAYVION AI Admin
          </h1>
          <p className="text-sm text-text-low mt-1">
            Sign in to manage articles and client inquiries
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-text-low mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-low/60"
                size={16}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@fayvionai.com"
                className="w-full bg-obsidian border border-border-dim/60 rounded-xl pl-10 pr-4 py-3 text-sm text-text-high focus:outline-none focus:border-accent-orange transition-colors placeholder:text-text-low/40"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-low mb-2">
              Password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-low/60"
                size={16}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••••••"
                className="w-full bg-obsidian border border-border-dim/60 rounded-xl pl-10 pr-4 py-3 text-sm text-text-high focus:outline-none focus:border-accent-orange transition-colors placeholder:text-text-low/40"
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
            disabled={isLoading}
            className="w-full py-3.5 px-5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover disabled:opacity-60 text-white font-medium text-sm transition-colors flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign In
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}
