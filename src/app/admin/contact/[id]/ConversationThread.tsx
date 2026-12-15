"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import {
  Send,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Mail,
  User,
  MessageSquarePlus,
  Paperclip,
  FileText,
  Image as ImageIcon,
  File,
  X,
  Reply,
  Maximize2,
  Minimize2,
  Download,
} from "lucide-react";
import { syncGmailReplies, recordClientReply } from "@/app/actions/contact";

interface MessageAttachment {
  filename: string;
  contentType: string;
  size: number;
  url?: string;
}

interface ConversationMessage {
  _id?: string;
  sender: "client" | "admin";
  authorName: string;
  authorEmail: string;
  subject?: string;
  text: string;
  deliveryStatus?: "sent" | "failed" | "received";
  deliveryError?: string;
  attachments?: MessageAttachment[];
  createdAt: string | Date;
}

interface ConversationThreadProps {
  id: string;
  clientName: string;
  clientEmail: string;
  service: string;
  initialMessage: string;
  initialCreatedAt: string | Date;
  messages: ConversationMessage[];
  gmailConfigured: boolean;
  gmailUser: string;
  resendConfigured?: boolean;
  resendFrom?: string;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ConversationThread({
  id,
  clientName,
  clientEmail,
  service,
  initialMessage,
  initialCreatedAt,
  messages,
  gmailConfigured,
  gmailUser,
  resendConfigured = false,
  resendFrom = "hello@fayvionai.com",
}: ConversationThreadProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const shortId = id.slice(-8).toUpperCase();
  const defaultSubject = `Re: ${service.split("-").join(" ")} Inquiry — FAYVION AI [#${shortId}]`;

  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [subject, setSubject] = useState(defaultSubject);
  const [replyText, setReplyText] = useState("");
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  // Manual client reply logger
  const [showLogClient, setShowLogClient] = useState(false);
  const [clientReplyText, setClientReplyText] = useState("");
  const [isLoggingClient, setIsLoggingClient] = useState(false);

  // Always ensure the client's original inquiry message appears first
  const openingClientMessage: ConversationMessage = {
    sender: "client",
    authorName: clientName,
    authorEmail: clientEmail,
    subject: `${service.split("-").join(" ")} Inquiry`,
    text: initialMessage,
    deliveryStatus: "received",
    createdAt: initialCreatedAt,
  };

  const threadMessages: ConversationMessage[] =
    !messages || messages.length === 0
      ? [openingClientMessage]
      : messages[0].sender === "client"
      ? messages
      : [openingClientMessage, ...messages];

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

  const handleSendReply = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if ((!replyText.trim() && attachments.length === 0) || isSending) return;

    setIsSending(true);
    setFeedback(null);

    try {
      const formData = new FormData();
      formData.append("subject", subject);
      formData.append("text", replyText);

      for (const file of attachments) {
        formData.append("files", file);
      }

      const response = await fetch(`/api/admin/contact/${id}/reply`, {
        method: "POST",
        body: formData,
      });

      const res = await response.json();

      if (response.ok && res.success) {
        setReplyText("");
        setAttachments([]);
        setIsComposerOpen(false);
        setIsExpanded(false);
        setFeedback({
          type: "success",
          text: `Email sent to ${clientEmail} via ${
            res.provider === "gmail_smtp" ? "Gmail SMTP" : "Resend"
          }.`,
        });
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Email could not be delivered.",
        });
      }

      router.refresh();
    } catch (err: any) {
      setFeedback({ type: "error", text: err.message || "Failed to send reply" });
    } finally {
      setIsSending(false);
    }
  };

  const handleSyncInbox = async () => {
    setIsSyncing(true);
    setFeedback(null);

    try {
      const res = await syncGmailReplies(id);

      if (res.success) {
        setFeedback({
          type: "success",
          text:
            res.importedCount && res.importedCount > 0
              ? `Imported ${res.importedCount} new reply(s) from Gmail.`
              : "Inbox checked — no new client replies yet.",
        });
        router.refresh();
      } else {
        setFeedback({ type: "error", text: res.error || "Sync failed" });
      }
    } catch (err: any) {
      setFeedback({ type: "error", text: err.message || "Sync failed" });
    } finally {
      setIsSyncing(false);
    }
  };

  const handleLogClientReply = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientReplyText.trim() || isLoggingClient) return;

    setIsLoggingClient(true);
    setFeedback(null);

    try {
      const res = await recordClientReply(id, { text: clientReplyText, subject });

      if (res.success) {
        setClientReplyText("");
        setShowLogClient(false);
        setFeedback({ type: "success", text: "Client reply added to thread." });
        router.refresh();
      } else {
        setFeedback({ type: "error", text: res.error || "Failed to log reply" });
      }
    } catch (err: any) {
      setFeedback({ type: "error", text: err.message || "Failed to log reply" });
    } finally {
      setIsLoggingClient(false);
    }
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith("image/")) return <ImageIcon size={13} className="text-accent-neon" />;

    if (type === "application/pdf") return <FileText size={13} className="text-red-400" />;

    return <File size={13} className="text-text-low" />;
  };

  return (
    <div className="bg-surface-100 border border-border-dim/50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border-dim/40 bg-white/[0.02] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-display font-semibold text-text-high flex items-center gap-2">
            <Mail size={16} className="text-accent-neon" />
            Client Conversation
          </h2>
          <p className="text-xs text-text-low mt-0.5">
            {resendConfigured
              ? `Sending via Resend (${resendFrom})${gmailConfigured ? ` · Inbox sync (${gmailUser})` : ""}`
              : gmailConfigured
              ? `Connected via Gmail (${gmailUser})`
              : "Add RESEND_API_KEY or GMAIL_APP_PASSWORD to .env"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowLogClient((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-dim/60 bg-obsidian text-xs text-text-low hover:text-white transition-colors"
          >
            <MessageSquarePlus size={14} />
            Log Client Reply
          </button>

          <button
            type="button"
            onClick={handleSyncInbox}
            disabled={isSyncing}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-dim/60 bg-obsidian text-xs text-accent-neon hover:border-accent-neon transition-colors disabled:opacity-50"
          >
            <RefreshCw size={13} className={isSyncing ? "animate-spin" : ""} />
            {isSyncing ? "Syncing..." : "Sync Gmail Replies"}
          </button>
        </div>
      </div>

      {/* Thread Messages */}
      <div className="p-6 space-y-5 max-h-[540px] overflow-y-auto bg-obsidian/40">
        {threadMessages.map((msg, idx) => {
          const isAdmin = msg.sender === "admin";

          return (
            <div
              key={msg._id || idx}
              className={`flex flex-col ${isAdmin ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-5 py-4 border ${
                  isAdmin
                    ? "bg-accent-orange/15 border-accent-orange/30 text-text-high"
                    : "bg-surface-100 border-border-dim/60 text-text-high"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-2 text-xs">
                  <span
                    className={`font-semibold inline-flex items-center gap-1.5 ${
                      isAdmin ? "text-accent-orange" : "text-accent-neon"
                    }`}
                  >
                    <User size={12} />
                    {msg.authorName}
                  </span>
                  <span className="text-text-low/50">·</span>
                  <span className="text-text-low">
                    {format(new Date(msg.createdAt), "MMM d, yyyy · HH:mm")}
                  </span>
                  {isAdmin && msg.deliveryStatus === "sent" && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#00F5D4]">
                      <CheckCircle2 size={11} /> Sent
                    </span>
                  )}
                  {isAdmin && msg.deliveryStatus === "failed" && (
                    <span
                      title={msg.deliveryError || "Delivery failed"}
                      className="inline-flex items-center gap-1 text-[11px] text-red-400"
                    >
                      <AlertCircle size={11} /> Failed
                    </span>
                  )}
                </div>

                {msg.subject && idx > 0 && (
                  <div className="text-xs font-mono text-text-low/80 mb-2">
                    Subject: {msg.subject}
                  </div>
                )}

                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-2">
                    {msg.attachments.map((att, aIdx) => (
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

                {isAdmin && msg.deliveryStatus === "failed" && msg.deliveryError && (
                  <p className="mt-2 text-xs text-red-400/90 border-t border-red-500/20 pt-2">
                    Delivery error: {msg.deliveryError}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Optional Manual Client Reply Logger */}
      {showLogClient && (
        <form
          onSubmit={handleLogClientReply}
          className="px-6 py-4 border-t border-border-dim/40 bg-surface-200/40 space-y-3"
        >
          <div className="text-xs font-medium text-accent-neon">
            Record Client Reply ({clientName})
          </div>
          <textarea
            value={clientReplyText}
            onChange={(e) => setClientReplyText(e.target.value)}
            placeholder="Paste a client reply (e.g. from phone/WhatsApp or local test)..."
            rows={3}
            className="w-full bg-obsidian border border-border-dim/60 rounded-xl p-3 text-sm text-text-high focus:outline-none focus:border-accent-neon resize-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowLogClient(false)}
              className="px-3 py-1.5 rounded-lg text-xs text-text-low hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoggingClient || !clientReplyText.trim()}
              className="px-4 py-1.5 rounded-lg bg-accent-neon text-obsidian font-medium text-xs disabled:opacity-50"
            >
              {isLoggingClient ? "Saving..." : "Add to Thread"}
            </button>
          </div>
        </form>
      )}

      {/* Feedback Banner */}
      {feedback && (
        <div className="px-6 pt-4">
          <div
            className={`px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border ${
              feedback.type === "success"
                ? "bg-[#00F5D4]/10 border-[#00F5D4]/30 text-[#00F5D4]"
                : "bg-red-500/10 border-red-500/30 text-red-400"
            }`}
          >
            {feedback.type === "success" ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
            <span>{feedback.text}</span>
          </div>
        </div>
      )}

      {/* Collapsible Reply Composer (Closed by Default) */}
      {!isComposerOpen ? (
        <div className="p-5 border-t border-border-dim/40 bg-surface-100 flex items-center justify-between gap-4">
          <span className="text-xs text-text-low">
            Reply directly to <span className="text-text-high">{clientEmail}</span>
          </span>
          <button
            type="button"
            onClick={() => setIsComposerOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover text-white text-sm font-medium transition-colors"
          >
            <Reply size={16} />
            Reply to Client
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSendReply}
          className="p-6 border-t border-border-dim/40 bg-surface-100 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-high">
              Reply to {clientName} ({clientEmail})
            </span>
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
                title="Close reply box"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs text-text-low mb-1.5">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-obsidian border border-border-dim/60 rounded-xl px-3.5 py-2 text-sm text-text-high focus:outline-none focus:border-accent-orange transition-colors"
            />
          </div>

          <div>
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                  e.preventDefault();
                  handleSendReply();
                }
              }}
              placeholder={`Write your email reply to ${clientName}...`}
              rows={isExpanded ? 10 : 5}
              className="w-full bg-obsidian border border-border-dim/60 rounded-xl p-4 text-sm text-text-high focus:outline-none focus:border-accent-orange transition-colors resize-y placeholder:text-text-low/40"
            />
          </div>

          {/* Selected Attachments */}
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

          {/* Hidden File Input (supports PDF, images, docs, zip, any project file) */}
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
                Max 10 MB/file · Ctrl+Enter to send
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
                disabled={isSending || (!replyText.trim() && attachments.length === 0)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-orange hover:bg-accent-orange-hover disabled:opacity-50 text-white text-sm font-medium transition-colors"
              >
                {isSending ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
                {isSending ? "Sending..." : "Send Email Reply"}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
