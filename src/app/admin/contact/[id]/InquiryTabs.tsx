"use client";

import { useState } from "react";
import { Mail, Lock } from "lucide-react";

interface InquiryTabsProps {
  clientCount: number;
  internalCount: number;
  clientContent: React.ReactNode;
  internalContent: React.ReactNode;
}

export function InquiryTabs({
  clientCount,
  internalCount,
  clientContent,
  internalContent,
}: InquiryTabsProps) {
  const [activeTab, setActiveTab] = useState<"client" | "internal">("client");

  return (
    <div className="space-y-4">
      {/* Tab Navigation */}
      <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-surface-100 border border-border-dim/50">
        <button
          type="button"
          onClick={() => setActiveTab("client")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            activeTab === "client"
              ? "bg-accent-orange text-white shadow-sm"
              : "text-text-low hover:text-white"
          }`}
        >
          <Mail size={15} />
          <span>Client Conversation</span>
          <span
            className={`px-2 py-0.5 rounded-full text-xs ${
              activeTab === "client"
                ? "bg-white/20 text-white"
                : "bg-obsidian text-text-low"
            }`}
          >
            {clientCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("internal")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            activeTab === "internal"
              ? "bg-accent-orange text-white shadow-sm"
              : "text-text-low hover:text-white"
          }`}
        >
          <Lock size={15} />
          <span>Internal Notes</span>
          <span
            className={`px-2 py-0.5 rounded-full text-xs ${
              activeTab === "internal"
                ? "bg-white/20 text-white"
                : "bg-obsidian text-text-low"
            }`}
          >
            {internalCount}
          </span>
        </button>
      </div>

      {/* Active Panel */}
      <div>{activeTab === "client" ? clientContent : internalContent}</div>
    </div>
  );
}
