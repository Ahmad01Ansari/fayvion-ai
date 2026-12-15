import { ArrowLeft, Mail, Phone, Building2, Globe, Send, Calendar, Compass } from "lucide-react";
import Link from "next/link";
import { getSubmissionById } from "@/app/actions/contact";
import { getTeamMembers } from "@/app/actions/team";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { format } from "date-fns";
import { StatusActions } from "./StatusActions";
import { NotesEngine } from "./NotesEngine";
import { InquiryDetailActions } from "./InquiryDetailActions";
import { ConversationThread } from "./ConversationThread";
import { InquiryTabs } from "./InquiryTabs";
import { LeadStageStepper } from "./LeadStageStepper";
import { LeadAssignSelect } from "./LeadAssignSelect";
import { getGmailConfig, getResendConfig } from "@/lib/email";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Inquiry Detail | FAYVION AI Admin",
};

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  const isAdmin = session.user.role === "admin";
  const { id } = await params;

  const [{ data: submission }, teamResult] = await Promise.all([
    getSubmissionById(id),
    isAdmin ? getTeamMembers() : Promise.resolve({ data: [] }),
  ]);

  if (!submission) {
    notFound();
  }

  const employees = teamResult?.data || [];
  const gmail = getGmailConfig();
  const resend = getResendConfig();

  const assignedList: Array<{ userId: string; name: string; email: string }> = Array.isArray(
    submission.assignedTo
  )
    ? submission.assignedTo
    : submission.assignedTo?.userId
    ? [submission.assignedTo]
    : [];

  const assignedUserIds = assignedList.flatMap((a) => (a.userId ? [a.userId] : []));

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-6xl mx-auto">
      <div className="mb-8">
        <Link
          href="/admin/contact"
          className="inline-flex items-center gap-2 text-xs text-text-low hover:text-accent-neon transition-colors mb-5"
        >
          <ArrowLeft size={14} />
          Back to Inquiries
        </Link>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-display font-semibold text-text-high tracking-tight">
              {submission.name}
            </h1>
            <p className="text-sm text-accent-neon mt-1 capitalize">
              {submission.service?.split("-").join(" ")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <StatusActions id={submission._id} currentStatus={submission.status} />
            <InquiryDetailActions
              id={submission._id}
              name={submission.name}
              currentStatus={submission.status}
              canDelete={isAdmin}
            />
          </div>
        </div>
      </div>

      {/* Visual Lead Pipeline Stage Stepper */}
      <LeadStageStepper id={submission._id} currentStatus={submission.status} />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Main Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Contact & Scope Details */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-low">
                Contact Information
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-text-low inline-flex items-center gap-2">
                    <Mail size={14} /> Email
                  </span>
                  <span className="text-text-high truncate">{submission.email}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-text-low inline-flex items-center gap-2">
                    <Building2 size={14} /> Company
                  </span>
                  <span className="text-text-high">{submission.company || "Individual"}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-text-low inline-flex items-center gap-2">
                    <Phone size={14} /> Phone
                  </span>
                  <span className="text-text-high">{submission.phone || "Not provided"}</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-low">
                Project Scope
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-text-low">Budget</span>
                  <span className="text-accent-orange font-semibold">
                    {submission.budget || "Not specified"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-text-low inline-flex items-center gap-2">
                    <Globe size={14} /> Country
                  </span>
                  <span className="text-text-high">{submission.country || "Not specified"}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-text-low inline-flex items-center gap-2">
                    <Compass size={14} /> Source Page
                  </span>
                  <span className="text-text-low font-mono text-xs">{submission.sourcePage || "/"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Client Conversation vs Internal Notes Navigation */}
          <InquiryTabs
            clientCount={(submission.messages || []).length || 1}
            internalCount={(submission.notes || []).length}
            clientContent={
              <ConversationThread
                id={submission._id}
                clientName={submission.name}
                clientEmail={submission.email}
                service={submission.service}
                initialMessage={submission.message}
                initialCreatedAt={submission.createdAt}
                messages={submission.messages || []}
                gmailConfigured={gmail.configured}
                gmailUser={gmail.user}
                resendConfigured={resend.configured}
                resendFrom={resend.replyTo}
              />
            }
            internalContent={
              <NotesEngine id={submission._id} initialNotes={submission.notes || []} />
            }
          />
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {isAdmin ? (
            <LeadAssignSelect
              contactId={submission._id}
              assignedUserIds={assignedUserIds}
              employees={employees}
            />
          ) : (
            assignedList.length > 0 && (
              <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl space-y-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-text-low">
                  Assigned Team
                </h3>
                <div className="space-y-2">
                  {assignedList.map((emp) => (
                    <div key={emp.userId || emp.email}>
                      <div className="text-sm font-medium text-accent-neon">{emp.name}</div>
                      <div className="text-xs text-text-low">{emp.email}</div>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}

          <div className="bg-surface-100 border border-border-dim/50 p-6 rounded-2xl space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-low">
              Submission Details
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-text-low inline-flex items-center gap-2">
                  <Calendar size={14} /> Received
                </span>
                <span className="text-text-high">
                  {format(new Date(submission.createdAt), "MMM d, yyyy · HH:mm")}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-low">Reference ID</span>
                <span className="text-xs font-mono text-text-low">
                  {submission._id.toString().slice(-8).toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 border border-accent-orange/30 bg-accent-orange/10 rounded-2xl space-y-4">
            <p className="text-xs text-text-high leading-relaxed">
              Ready to respond to {submission.name}? Open your email client with a pre-filled subject line.
            </p>
            <a
              href={`mailto:${submission.email}?subject=${encodeURIComponent(
                `Re: ${submission.service?.split("-").join(" ")} Inquiry — FAYVION AI`
              )}`}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent-orange hover:bg-accent-orange-hover text-white text-sm font-medium transition-colors"
            >
              <Send size={15} />
              Reply via Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
