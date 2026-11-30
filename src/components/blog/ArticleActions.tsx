"use client";

import { useState } from "react";
import { Share2, Bookmark, Check } from "lucide-react";

interface ArticleActionsProps {
  title: string;
  url: string;
}

export function ArticleActions({ title, url }: ArticleActionsProps) {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <div className="flex lg:flex-col items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        title="Copy article link"
        className="w-11 h-11 rounded-xl border border-border-dim bg-surface-100/80 flex items-center justify-center text-text-low hover:text-accent-orange hover:border-accent-orange transition-all"
      >
        {copied ? <Check size={17} className="text-[#00F5D4]" /> : <Share2 size={17} />}
      </button>

      <a
        href={linkedInShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={`Share "${title}" on LinkedIn`}
        className="w-11 h-11 rounded-xl border border-border-dim bg-surface-100/80 flex items-center justify-center text-text-low hover:text-[#00D4FF] hover:border-[#00D4FF] transition-all"
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      </a>

      <button
        type="button"
        onClick={() => setBookmarked((b) => !b)}
        title={bookmarked ? "Saved" : "Bookmark article"}
        className={`w-11 h-11 rounded-xl border bg-surface-100/80 flex items-center justify-center transition-all ${
          bookmarked
            ? "border-accent-neon text-accent-neon"
            : "border-border-dim text-text-low hover:text-accent-neon hover:border-accent-neon"
        }`}
      >
        <Bookmark size={17} fill={bookmarked ? "currentColor" : "none"} />
      </button>
    </div>
  );
}
