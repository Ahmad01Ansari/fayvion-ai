"use server";

import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { sendThreadedReplyEmail, sendLeadAssignedEmail, getGmailConfig, stripQuotedReply } from "@/lib/email";
import { ImapFlow } from "imapflow";
import { simpleParser } from "mailparser";
import User from "@/models/User";
import { SITE_CONFIG } from "@/constants/site";

function normalizeAssignedList(assignedTo: any): Array<{ userId?: string; email?: string; name?: string }> {
  if (!assignedTo) return [];
  return Array.isArray(assignedTo) ? assignedTo : [assignedTo];
}

function canAccessContact(session: any, contact: any): boolean {
  if (!session?.user) return false;
  if (session.user.role === "admin") return true;
  const list = normalizeAssignedList(contact?.assignedTo);
  const userEmail = session.user.email?.trim().toLowerCase();
  return list.some(
    (a) =>
      (a.userId && a.userId === session.user.id) ||
      (userEmail && a.email?.trim().toLowerCase() === userEmail)
  );
}

import { requireActiveSession } from "@/lib/session-guard";
import { logAudit } from "@/lib/audit";

// Public Submission Schema
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().optional(),
  country: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  sourcePage: z.string().default("/"),
});

/**
 * Security Middleware for Server Actions
 */
async function verifySession() {
  return requireActiveSession();
}

/**
 * Create a new lead submission (Public)
 */
export async function createSubmission(data: any) {
  try {
    await dbConnect();
    const validatedData = contactSchema.parse(data);

    const submission = await Contact.create({
      ...validatedData,
      status: "new",
      notes: [],
      messages: [
        {
          sender: "client",
          authorName: validatedData.name,
          authorEmail: validatedData.email,
          subject: `${validatedData.service} Inquiry`,
          text: validatedData.message,
          deliveryStatus: "received",
          createdAt: new Date(),
        },
      ],
    });

    revalidatePath("/admin/contact");
    return { success: true, id: submission._id.toString() };
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.issues[0].message };
    }
    return { success: false, error: error.message || "Failed to log transmission" };
  }
}

/**
 * Get all submissions (Admin)
 */
export async function getSubmissions(options: { 
  filter?: any, 
  sort?: any, 
  limit?: number 
} = {}) {
  try {
    const session = await verifySession();
    await dbConnect();
    
    const { filter = {}, sort = { createdAt: -1 }, limit = 0 } = options;
    const queryFilter = { ...filter };

    // Strict Row-Level RBAC: employees only see leads assigned to them
    if (session.user.role !== "admin") {
      const userEmail = session.user.email?.trim().toLowerCase();
      queryFilter.$or = [
        { "assignedTo.userId": session.user.id },
        ...(userEmail ? [{ "assignedTo.email": userEmail }] : []),
      ];
    }

    const submissions = await Contact.find(queryFilter).sort(sort).limit(limit);
    
    return { success: true, data: JSON.parse(JSON.stringify(submissions)) };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Get single submission details (Admin or Assigned Employee)
 */
export async function getSubmissionById(id: string) {
  try {
    const session = await verifySession();
    await dbConnect();
    
    const submission = await Contact.findById(id);
    if (!submission) return { success: false, error: "Submission not found" };
    if (!canAccessContact(session, submission)) {
      return { success: false, error: "Forbidden: Lead not assigned to you" };
    }
    
    return { success: true, data: JSON.parse(JSON.stringify(submission)) };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Update submission status / lead stage (Admin or Assigned Employee)
 */
export async function updateSubmissionStatus(id: string, status: string) {
  try {
    const session = await verifySession();
    await dbConnect();

    const existing = await Contact.findById(id);
    if (!existing) return { success: false, error: "Inquiry identity not found" };
    if (!canAccessContact(session, existing)) {
      return { success: false, error: "Forbidden: Lead not assigned to you" };
    }

    await Contact.findByIdAndUpdate(id, { status }, { new: true });
    await logAudit({
      session,
      action: "lead.stage_updated",
      targetType: "lead",
      targetId: id,
      details: { from: existing.status, to: status },
    });
    
    revalidatePath("/admin/contact");
    revalidatePath(`/admin/contact/${id}`);
    revalidatePath("/admin");
    
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Add internal note to submission (Admin)
 */
export async function addInternalNote(id: string, text: string) {
  try {
    const session = await verifySession();
    await dbConnect();

    const existing = await Contact.findById(id);
    if (!existing) return { success: false, error: "Target inquiry lost" };
    if (!canAccessContact(session, existing)) {
      return { success: false, error: "Forbidden: Lead not assigned to you" };
    }
    
    const author = session.user?.name || "System Operator";
    
    await Contact.findByIdAndUpdate(
      id,
      { 
        $push: { 
          notes: { text, author, createdAt: new Date() } 
        } 
      },
      { new: true }
    );
    
    revalidatePath(`/admin/contact/${id}`);
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Delete submission record (Admin only)
 */
export async function deleteSubmission(id: string) {
  try {
    const session = await verifySession();
    if (session.user.role !== "admin") {
      return { success: false, error: "Forbidden: Only admins can delete leads." };
    }
    await dbConnect();
    
    await Contact.findByIdAndDelete(id);
    await logAudit({
      session,
      action: "lead.deleted",
      targetType: "lead",
      targetId: id,
    });
    
    revalidatePath("/admin/contact");
    revalidatePath("/admin");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Assign or unassign one or multiple employees to a lead (Admin only)
 */
export async function assignLead(
  contactId: string,
  employeeInput: string[] | string | null
) {
  try {
    const session = await verifySession();
    if (session.user.role !== "admin") {
      return { success: false, error: "Forbidden: Only admins can assign leads." };
    }

    await dbConnect();
    const contact = await Contact.findById(contactId);
    if (!contact) {
      return { success: false, error: "Lead not found." };
    }

    const rawIds = Array.isArray(employeeInput)
      ? employeeInput
      : employeeInput
      ? [employeeInput]
      : [];
    const uniqueIds = Array.from(new Set(rawIds.filter(Boolean)));

    if (uniqueIds.length === 0) {
      await Contact.findByIdAndUpdate(
        contactId,
        { $set: { assignedTo: [] } },
        { strict: false }
      );
      revalidatePath("/admin/contact");
      revalidatePath(`/admin/contact/${contactId}`);
      revalidatePath("/admin");
      return { success: true, assignedTo: [] };
    }

    const employees = await User.find({
      _id: { $in: uniqueIds },
      isActive: true,
    });

    const previousList = normalizeAssignedList(contact.assignedTo);
    const previousIds = new Set(previousList.map((a) => a.userId).filter(Boolean));

    const assignedTo = employees.map((emp) => {
      const existing = previousList.find((a) => a.userId === emp._id.toString());
      return {
        userId: emp._id.toString(),
        name: emp.name,
        email: emp.email,
        assignedAt: existing ? new Date() : new Date(),
      };
    });

    await Contact.findByIdAndUpdate(
      contactId,
      { $set: { assignedTo } },
      { strict: false }
    );
    await logAudit({
      session,
      action: "lead.assigned",
      targetType: "lead",
      targetId: contactId,
      details: { assignedEmails: assignedTo.map((a) => a.email) },
    });

    const baseUrl = process.env.NEXTAUTH_URL || SITE_CONFIG.url || "http://localhost:3000";
    const leadUrl = `${baseUrl.replace(/\/$/, "")}/admin/contact/${contactId}`;

    // Notify only newly added employees
    for (const emp of employees) {
      if (!previousIds.has(emp._id.toString())) {
        await sendLeadAssignedEmail({
          toEmail: emp.email,
          employeeName: emp.name,
          leadName: contact.name,
          leadService: contact.service.split("-").join(" "),
          leadUrl,
          assignedBy: session.user.name || "FAYVION AI Admin",
        });
      }
    }

    revalidatePath("/admin/contact");
    revalidatePath(`/admin/contact/${contactId}`);
    revalidatePath("/admin");
    return { success: true, assignedTo };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to assign lead" };
  }
}


/**
 * Send a threaded email reply to the client and record it in the inquiry conversation (Admin)
 */
export async function sendInquiryReply(
  id: string,
  payload: { subject: string; text: string }
) {
  try {
    const session = await verifySession();
    await dbConnect();

    const text = payload.text?.trim();
    if (!text) {
      return { success: false, error: "Reply message cannot be empty." };
    }

    const contact = await Contact.findById(id);
    if (!contact) {
      return { success: false, error: "Inquiry not found." };
    }
    if (!canAccessContact(session, contact)) {
      return { success: false, error: "Forbidden: Lead not assigned to you." };
    }

    const shortId = contact._id.toString().slice(-8).toUpperCase();
    const subject =
      payload.subject?.trim() ||
      `Re: ${contact.service.split("-").join(" ")} Inquiry — FAYVION AI [#${shortId}]`;

    const previousMessageIds = (contact.messages || [])
      .map((m: any) => m.messageId)
      .filter(Boolean) as string[];
    const lastMessageId = previousMessageIds[previousMessageIds.length - 1];

    const senderName = session.user?.name || "FAYVION AI Team";

    const sendResult = await sendThreadedReplyEmail({
      toEmail: contact.email,
      clientName: contact.name,
      subject,
      text,
      senderName,
      shortId,
      inReplyTo: lastMessageId,
      references: previousMessageIds,
    });

    const newMessage = {
      sender: "admin" as const,
      authorName: senderName,
      authorEmail: sendResult.fromEmail,
      subject,
      text,
      messageId: sendResult.messageId,
      inReplyTo: lastMessageId,
      deliveryStatus: sendResult.success ? ("sent" as const) : ("failed" as const),
      deliveryError: sendResult.error,
      createdAt: new Date(),
    };

    const nextStatus =
      sendResult.success && contact.status === "new" ? "contacted" : contact.status;

    await Contact.findByIdAndUpdate(id, {
      $push: { messages: newMessage },
      $set: { status: nextStatus },
    });

    revalidatePath(`/admin/contact/${id}`);
    revalidatePath("/admin/contact");

    if (!sendResult.success) {
      return {
        success: false,
        error: sendResult.error || "Email delivery failed",
        savedToThread: true,
      };
    }

    return { success: true, provider: sendResult.provider };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to send reply" };
  }
}

/**
 * Sync incoming client replies from Gmail IMAP into matching inquiry conversations (Admin)
 */
export async function syncGmailReplies(targetContactId?: string) {
  let client: ImapFlow | null = null;
  try {
    const session = await verifySession();
    const gmail = getGmailConfig();
    if (!gmail.configured) {
      return {
        success: false,
        error: "Gmail App Password is not configured yet. Add GMAIL_APP_PASSWORD to .env.",
      };
    }

    await dbConnect();

    client = new ImapFlow({
      host: process.env.IMAP_HOST || "imap.gmail.com",
      port: Number(process.env.IMAP_PORT || 993),
      secure: true,
      auth: {
        user: gmail.user,
        pass: gmail.pass,
      },
      logger: false,
    });

    await client.connect();
    const lock = await client.getMailboxLock("INBOX");

    let importedCount = 0;

    try {
      const sinceDate = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
      const uids = await client.search({ since: sinceDate });
      const recentUids = Array.isArray(uids) ? uids.slice(-40) : [];

      for (const uid of recentUids) {
        const msg = await client.fetchOne(String(uid), { source: true });
        if (!msg || !("source" in msg) || !msg.source) continue;

        const parsed = await simpleParser(msg.source);
        const fromAddress = parsed.from?.value?.[0]?.address?.toLowerCase();
        if (!fromAddress || fromAddress === gmail.user.toLowerCase()) continue;

        const messageId = parsed.messageId || `imap-${uid}-${parsed.date?.getTime() || Date.now()}`;
        const subject = parsed.subject || "";
        const inReplyTo = typeof parsed.inReplyTo === "string" ? parsed.inReplyTo : undefined;
        const rawRefs = parsed.references;
        const refList = Array.isArray(rawRefs) ? rawRefs : rawRefs ? [rawRefs] : [];

        // Match target contact
        let contact: any = null;

        // 1. Match [#SHORTID] in subject
        const tagMatch = subject.match(/\[#([A-F0-9]{6,12})\]/i);
        if (tagMatch && targetContactId) {
          const candidate = await Contact.findById(targetContactId);
          if (candidate && candidate._id.toString().slice(-8).toUpperCase() === tagMatch[1].toUpperCase()) {
            contact = candidate;
          }
        }

        // 2. Match In-Reply-To / References against stored messages
        const lookupIds = [inReplyTo, ...refList].filter(Boolean) as string[];
        if (!contact && lookupIds.length > 0) {
          contact = await Contact.findOne({
            "messages.messageId": { $in: lookupIds },
          });
        }

        // 3. Fallback: match by client email (if syncing a specific contact or latest open contact)
        if (!contact) {
          if (targetContactId) {
            const candidate = await Contact.findById(targetContactId);
            if (candidate && candidate.email.toLowerCase() === fromAddress) {
              contact = candidate;
            }
          } else {
            contact = await Contact.findOne({ email: fromAddress }).sort({ createdAt: -1 });
          }
        }

        if (!contact) continue;
        if (targetContactId && contact._id.toString() !== targetContactId) continue;
        if (!canAccessContact(session, contact)) continue;

        // Deduplicate by messageId
        const alreadyImported = (contact.messages || []).some(
          (m: any) => m.messageId === messageId
        );
        if (alreadyImported) continue;

        const cleanedText = stripQuotedReply(parsed.text || "");
        if (!cleanedText) continue;

        await Contact.findByIdAndUpdate(contact._id, {
          $push: {
            messages: {
              sender: "client",
              authorName: parsed.from?.value?.[0]?.name || contact.name,
              authorEmail: fromAddress,
              subject,
              text: cleanedText,
              messageId,
              inReplyTo,
              deliveryStatus: "received",
              createdAt: parsed.date || new Date(),
            },
          },
        });

        importedCount++;
      }
    } finally {
      lock.release();
    }

    await client.logout();

    if (targetContactId) {
      revalidatePath(`/admin/contact/${targetContactId}`);
    }
    revalidatePath("/admin/contact");

    return { success: true, importedCount };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to sync Gmail inbox" };
  } finally {
    if (client) {
      try {
        await client.close();
      } catch {
        // ignore close errors
      }
    }
  }
}

/**
 * Record a client reply manually (useful for local testing or phone/WhatsApp follow-ups)
 */
export async function recordClientReply(
  id: string,
  payload: { text: string; subject?: string }
) {
  try {
    const session = await verifySession();
    await dbConnect();

    const text = payload.text?.trim();
    if (!text) {
      return { success: false, error: "Message cannot be empty." };
    }

    const contact = await Contact.findById(id);
    if (!contact) {
      return { success: false, error: "Inquiry not found." };
    }
    if (!canAccessContact(session, contact)) {
      return { success: false, error: "Forbidden: Lead not assigned to you." };
    }

    await Contact.findByIdAndUpdate(id, {
      $push: {
        messages: {
          sender: "client",
          authorName: contact.name,
          authorEmail: contact.email,
          subject: payload.subject?.trim() || `Re: ${contact.service} Inquiry`,
          text,
          deliveryStatus: "received",
          createdAt: new Date(),
        },
      },
    });

    revalidatePath(`/admin/contact/${id}`);
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to record client reply" };
  }
}
