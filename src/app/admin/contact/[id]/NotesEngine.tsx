"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  MessageSquare,
  Loader2,
  Send,
  Clock,
  Paperclip,
  FileText,
  Image as ImageIcon,
  File,
  X,
  Plus,
  Maximize2,
  Minimize2,
  Download,
  Lock,
  AlertCircle,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface NoteAttachment {
  filename: string;
  contentType: string;
  size: number;
  url?: string;
}

interface InternalNote {
  text: string;
  author: string;
  attachments?: NoteAttachment[];
  createdAt: string | Date;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function NotesEngine({
  id,
  initialNotes,
}: {
  id: string;
  initialNotes: InternalNote[];
}) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);

    if (selected.length > 0) {
      setAttachments((prev) => [...prev, ...selected]);
    }

    e.target.value = "";
  };

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith("image/")) return <ImageIcon size={13} className="text-accent-neon" />;

    if (type === "application/pdf") return <FileText size={13} className="text-red-400" />;

    return <File size={13} className="text-text-low" />;
  };

  const submitNote = async () => {
    if ((!noteText.trim() && attachments.length === 0) || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const formData = new FormData();
      formData.append("text", noteText);

      for (const file of attachments) {
        formData.append("files", file);
      }

      const response = await fetch(`/api/admin/contact/${id}/notes`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to save note");
      }

      setNoteText("");
      setAttachments([]);
      setIsComposerOpen(false);
      setIsExpanded(false);
      router.refresh();
    } catch (error: any) {
      setErrorMsg(error.message || "Failed to save note");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitNote();
  };

  return (
    <div className="bg-surface-100 border border-border-dim/50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border-dim/40 bg-white/[0.02] flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-display font-semibold text-text-high flex items-center gap-2">
            <Lock size={15} className="text-accent-neon" />
            Internal Notes
          </h2>
          <p className="text-xs text-text-low mt-0.5">
            Private team-only notes and files (never emailed to the client)
          </p>
        </div>
        <div className="text-xs text-text-low">{initialNotes.length} notes</div>
      </div>

      {/* Notes List */}
      <div className="p-6 space-y-4 max-h-[500px] overflow-y-auto bg-obsidian/40">
        {initialNotes.length === 0 ? (
          <div className="py-12 border border-dashed border-border-dim/40 rounded-xl text-center">
            <MessageSquare size={22} className="mx-auto mb-2 text-text-low/40" />
            <p className="text-xs text-text-low">No internal notes added yet.</p>
          </div>
        ) : (
          [...initialNotes]
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .map((note, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-surface-100 border border-border-dim/50 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-medium text-accent-neon">{note.author}</span>
                  <span className="text-text-low/40">·</span>
                  <span className="text-text-low inline-flex items-center gap-1">
                    <Clock size={11} /> {formatDistanceToNow(new Date(note.createdAt))} ago
                  </span>
                </div>
                <p className="text-sm text-text-high leading-relaxed whitespace-pre-wrap">
                  {note.text}
                </p>
                {note.attachments && note.attachments.length > 0 && (
                  <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2">
                    {note.attachments.map((att, aIdx) => (
                      <a
                        key={aIdx}
                        href={att.url || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-obsidian/70 border border-border-dim/60 text-xs text-text-high hover:border-accent-neon transition-colors"
                      >
                        {getFileIcon(att.contentType)}
                        <span className="max-w-[180px] truncate">{att.filename}</span>
                        <span className="text-text-low/60">({formatBytes(att.size)})</span>
                        <Download size={12} className="text-text-low" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))
        )}
      </div>

      {/* Error Banner */}
      {errorMsg && (
        <div className="px-6 pt-4">
          <div className="px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border bg-red-500/10 border-red-500/30 text-red-400">
            <AlertCircle size={14} />
            <span>{errorMsg}</span>
          </div>
        </div>
      )}

      {/* Collapsible Composer (Closed by Default) */}
      {!isComposerOpen ? (
        <div className="p-5 border-t border-border-dim/40 bg-surface-100 flex items-center justify-between gap-4">
          <span className="text-xs text-text-low">
            Keep private follow-ups, estimates, and internal project files here.
          </span>
          <button
            type="button"
            onClick={() => setIsComposerOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover text-white text-sm font-medium transition-colors shrink-0"
          >
            <Plus size={16} />
            Add Internal Note
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleAddNote}
          className="p-6 border-t border-border-dim/40 bg-surface-100 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-high">New Internal Note</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsExpanded((v) => !v)}
                className="p-1.5 rounded-lg text-text-low hover:text-white hover:bg-white/5 transition-colors"
                title={isExpanded ? "Collapse editor" : "Expand editor"}
              >
                {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsComposerOpen(false);
                  setIsExpanded(false);
                }}
                className="p-1.5 rounded-lg text-text-low hover:text-white hover:bg-white/5 transition-colors"
                title="Close note pad"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            onKeyDown={(e) => {
              if ((e.altKey || e.metaKey || e.ctrlKey) && e.key === "Enter") {
                e.preventDefault();
                submitNote();
              }
            }}
            placeholder="Write a private internal note..."
            rows={isExpanded ? 9 : 4}
            className="w-full bg-obsidian border border-border-dim/60 rounded-xl p-4 text-sm text-text-high focus:outline-none focus:border-accent-orange transition-colors resize-y placeholder:text-text-low/40"
          />

          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {attachments.map((file, idx) => (
                <div
                  key={`${file.name}-${idx}`}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-obsidian border border-border-dim/60 text-xs text-text-high"
                >
                  {getFileIcon(file.type)}
                  <span className="max-w-[180px] truncate">{file.name}</span>
                  <span className="text-text-low/60">({formatBytes(file.size)})</span>
                  <button
                    type="button"
                    onClick={() => removeAttachment(idx)}
                    className="text-text-low hover:text-red-400 transition-colors"
                    aria-label={`Remove ${file.name}`}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFilesSelected}
            className="hidden"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border-dim/60 bg-obsidian text-xs font-medium text-text-low hover:text-white hover:border-accent-neon transition-colors"
              >
                <Paperclip size={14} className="text-accent-neon" />
                Attach Files (PDF, Image, Project Zip...)
              </button>
              <span className="text-xs text-text-low/60 hidden sm:inline">
                Max 10 MB/file · Ctrl+Enter to save
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsComposerOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-medium text-text-low hover:text-white transition-colors"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={isSubmitting || (!noteText.trim() && attachments.length === 0)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover disabled:opacity-50 text-white text-sm font-medium transition-colors"
              >
                {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
                {isSubmitting ? "Saving..." : "Save Note"}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
