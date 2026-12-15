import nodemailer from "nodemailer";
import { Resend } from "resend";

export function getGmailConfig() {
  const user = process.env.GMAIL_USER || process.env.SMTP_USER || process.env.ADMIN_EMAIL || "";
  const pass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || "";

  return {
    user,
    pass,
    configured: Boolean(user && pass),
  };
}

export function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY || "";
  const from = process.env.RESEND_FROM_EMAIL || "FAYVION AI <hello@fayvionai.com>";
  const replyTo = process.env.RESEND_REPLY_TO || "hello@fayvionai.com";

  return {
    apiKey,
    from,
    replyTo,
    configured: Boolean(apiKey),
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export interface EmailAttachmentInput {
  filename: string;
  content: Buffer;
  contentType: string;
}

interface DeliverEmailParams {
  to: string;
  subject: string;
  text: string;
  html: string;
  fromName?: string;
  replyTo?: string;
  messageId?: string;
  inReplyTo?: string;
  references?: string[];
  attachments?: EmailAttachmentInput[];
}

async function deliverEmail(params: DeliverEmailParams): Promise<{
  success: boolean;
  provider: "resend" | "gmail_smtp";
  messageId?: string;
  fromEmail: string;
  error?: string;
}> {
  const resendCfg = getResendConfig();
  const gmail = getGmailConfig();

  // 1. Prefer Resend (verified fayvionai.com domain)
  if (resendCfg.configured) {
    try {
      const resend = new Resend(resendCfg.apiKey);

      const fromAddress = params.fromName
        ? `${params.fromName} <${resendCfg.replyTo}>`
        : resendCfg.from;

      const headers: Record<string, string> = {};

      if (params.messageId) headers["Message-ID"] = params.messageId;

      if (params.inReplyTo) headers["In-Reply-To"] = params.inReplyTo;

      if (params.references?.length) headers["References"] = params.references.join(" ");

      const res = await resend.emails.send({
        from: fromAddress,
        to: params.to,
        replyTo: params.replyTo || resendCfg.replyTo,
        subject: params.subject,
        text: params.text,
        html: params.html,
        headers: Object.keys(headers).length ? headers : undefined,
        attachments: params.attachments?.map((a) => ({
          filename: a.filename,
          content: a.content,
        })),
      });

      if (res.error) {
        return {
          success: false,
          provider: "resend",
          fromEmail: fromAddress,
          error: res.error.message,
        };
      }

      return {
        success: true,
        provider: "resend",
        messageId: params.messageId || res.data?.id,
        fromEmail: fromAddress,
      };
    } catch (err: any) {
      return {
        success: false,
        provider: "resend",
        fromEmail: resendCfg.from,
        error: err?.message || "Resend delivery failed",
      };
    }
  }

  // 2. Fallback to Gmail SMTP
  if (gmail.configured) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: { user: gmail.user, pass: gmail.pass },
      });

      const info = await transporter.sendMail({
        from: `"${params.fromName || "FAYVION AI"}" <${gmail.user}>`,
        to: params.to,
        replyTo: params.replyTo || resendCfg.replyTo || gmail.user,
        subject: params.subject,
        text: params.text,
        html: params.html,
        messageId: params.messageId,
        inReplyTo: params.inReplyTo,
        references: params.references?.length ? params.references : undefined,
        attachments: params.attachments?.map((a) => ({
          filename: a.filename,
          content: a.content,
          contentType: a.contentType,
        })),
      });

      return {
        success: true,
        provider: "gmail_smtp",
        messageId: info.messageId || params.messageId,
        fromEmail: gmail.user,
      };
    } catch (err: any) {
      return {
        success: false,
        provider: "gmail_smtp",
        fromEmail: gmail.user,
        error: err?.message || "Gmail SMTP delivery failed",
      };
    }
  }

  return {
    success: false,
    provider: "resend",
    fromEmail: "unconfigured",
    error: "No email transport configured. Set RESEND_API_KEY or GMAIL_APP_PASSWORD.",
  };
}

function buildReplyHtml(params: {
  clientName: string;
  bodyText: string;
  senderName: string;
  shortId: string;
}) {
  const safeBody = escapeHtml(params.bodyText).replace(/\n/g, "<br />");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0B111E; color: #F1F4F8; padding: 32px 20px;">
      <div style="max-width: 600px; margin: 0 auto; background: #101722; border: 1px solid #1E293B; border-radius: 12px; overflow: hidden;">
        <div style="padding: 20px 24px; border-bottom: 1px solid #1E293B; background: #161E35;">
          <span style="font-weight: 700; font-size: 15px; color: #FFFFFF; letter-spacing: 0.04em;">FAYVION AI</span>
          <span style="float: right; font-size: 12px; color: #00D4FF; font-family: monospace;">Ref #${params.shortId}</span>
        </div>
        <div style="padding: 28px 24px; font-size: 15px; line-height: 1.7; color: #E2E8F0;">
          ${safeBody}
        </div>
        <div style="padding: 16px 24px; border-top: 1px solid #1E293B; font-size: 12px; color: #94A3B8;">
          Sent by ${escapeHtml(params.senderName)} · Reply directly to this email to continue the conversation.
        </div>
      </div>
    </div>
  `;
}

export async function sendThreadedReplyEmail(params: {
  toEmail: string;
  clientName: string;
  subject: string;
  text: string;
  senderName: string;
  shortId: string;
  inReplyTo?: string;
  references?: string[];
  attachments?: EmailAttachmentInput[];
}) {
  const generatedMessageId = `<inquiry-${params.shortId}-${Date.now()}@fayvionai.com>`;

  const html = buildReplyHtml({
    clientName: params.clientName,
    bodyText: params.text,
    senderName: params.senderName,
    shortId: params.shortId,
  });

  return deliverEmail({
    to: params.toEmail,
    subject: params.subject,
    text: params.text,
    html,
    messageId: generatedMessageId,
    inReplyTo: params.inReplyTo,
    references: params.references,
    attachments: params.attachments,
  });
}

/**
 * Strips quoted reply history from Gmail/Outlook replies so only the new message remains.
 */
export function stripQuotedReply(rawText: string): string {
  if (!rawText) return "";
  const lines = rawText.replace(/\r\n/g, "\n").split("\n");
  const cleaned: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();

    if (
      /^On .+ wrote:$/i.test(trimmed) ||
      /^-{2,}\s*Original Message\s*-{2,}$/i.test(trimmed) ||
      /^From:\s.+@/i.test(trimmed) ||
      /^Sent from my /i.test(trimmed)
    ) {
      break;
    }

    if (trimmed.startsWith(">")) continue;
    cleaned.push(line);
  }

  return cleaned.join("\n").trim() || rawText.trim();
}

export async function sendEmployeeInviteEmail(params: {
  toEmail: string;
  employeeName: string;
  tempPassword: string;
  loginUrl: string;
  invitedBy: string;
}): Promise<{ success: boolean; error?: string }> {
  const subject = "Welcome to FAYVION AI Admin Portal — Your Login Credentials";

  const text = [
    `Hi ${params.employeeName},`,
    "",
    `${params.invitedBy} has created your FAYVION AI Admin Portal account.`,
    "",
    `Login URL: ${params.loginUrl}`,
    `Email: ${params.toEmail}`,
    `Default Password: ${params.tempPassword}`,
    "",
    "Important: On your first login, you will be required to update your default password to your own personal password.",
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0B111E; color: #F1F4F8; padding: 32px 20px;">
      <div style="max-width: 580px; margin: 0 auto; background: #101722; border: 1px solid #1E293B; border-radius: 14px; overflow: hidden;">
        <div style="padding: 20px 24px; border-bottom: 1px solid #1E293B; background: #161E35;">
          <span style="font-weight: 700; font-size: 15px; color: #FFFFFF; letter-spacing: 0.04em;">FAYVION AI</span>
          <span style="float: right; font-size: 12px; color: #00D4FF; font-family: monospace;">Team Onboarding</span>
        </div>
        <div style="padding: 28px 24px; font-size: 15px; line-height: 1.7; color: #E2E8F0;">
          <p style="margin: 0 0 16px;">Hi <strong>${escapeHtml(params.employeeName)}</strong>,</p>
          <p style="margin: 0 0 20px;">
            ${escapeHtml(params.invitedBy)} has created your FAYVION AI Admin Portal account. Use the credentials below to sign in:
          </p>
          <div style="background: #0B111E; border: 1px solid #1E293B; border-radius: 10px; padding: 16px 18px; margin-bottom: 24px; font-family: monospace; font-size: 13px;">
            <div style="margin-bottom: 8px;"><span style="color: #94A3B8;">Email:</span> <span style="color: #FFFFFF;">${escapeHtml(params.toEmail)}</span></div>
            <div><span style="color: #94A3B8;">Default Password:</span> <span style="color: #00F5D4;">${escapeHtml(params.tempPassword)}</span></div>
          </div>
          <p style="margin: 0 0 24px;">
            <a href="${escapeHtml(params.loginUrl)}" style="display: inline-block; background: #287BFF; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 14px; padding: 12px 22px; border-radius: 10px;">
              Sign In to Admin Portal →
            </a>
          </p>
          <p style="margin: 0; font-size: 13px; color: #94A3B8;">
            On your first login, you will be asked to update this default password to your own personal password.
          </p>
        </div>
      </div>
    </div>
  `;

  return deliverEmail({
    to: params.toEmail,
    subject,
    text,
    html,
  });
}

export async function sendLeadAssignedEmail(params: {
  toEmail: string;
  employeeName: string;
  leadName: string;
  leadService: string;
  leadUrl: string;
  assignedBy: string;
}): Promise<{ success: boolean; error?: string }> {
  const subject = `New Lead Assigned: ${params.leadName} (${params.leadService})`;

  const text = [
    `Hi ${params.employeeName},`,
    "",
    `${params.assignedBy} assigned a new lead to you in the FAYVION AI Admin Portal.`,
    "",
    `Client: ${params.leadName}`,
    `Service: ${params.leadService}`,
    `Open Lead: ${params.leadUrl}`,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0B111E; color: #F1F4F8; padding: 32px 20px;">
      <div style="max-width: 580px; margin: 0 auto; background: #101722; border: 1px solid #1E293B; border-radius: 14px; overflow: hidden;">
        <div style="padding: 20px 24px; border-bottom: 1px solid #1E293B; background: #161E35;">
          <span style="font-weight: 700; font-size: 15px; color: #FFFFFF; letter-spacing: 0.04em;">FAYVION AI</span>
          <span style="float: right; font-size: 12px; color: #00D4FF; font-family: monospace;">Lead Assigned</span>
        </div>
        <div style="padding: 28px 24px; font-size: 15px; line-height: 1.7; color: #E2E8F0;">
          <p style="margin: 0 0 16px;">Hi <strong>${escapeHtml(params.employeeName)}</strong>,</p>
          <p style="margin: 0 0 20px;">
            ${escapeHtml(params.assignedBy)} assigned a new lead to you:
          </p>
          <div style="background: #0B111E; border: 1px solid #1E293B; border-radius: 10px; padding: 16px 18px; margin-bottom: 24px; font-size: 14px;">
            <div style="margin-bottom: 6px;"><span style="color: #94A3B8;">Client:</span> <strong style="color: #FFFFFF;">${escapeHtml(params.leadName)}</strong></div>
            <div><span style="color: #94A3B8;">Service:</span> <span style="color: #00F5D4;">${escapeHtml(params.leadService)}</span></div>
          </div>
          <p style="margin: 0;">
            <a href="${escapeHtml(params.leadUrl)}" style="display: inline-block; background: #287BFF; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 14px; padding: 12px 22px; border-radius: 10px;">
              Open Lead Conversation →
            </a>
          </p>
        </div>
      </div>
    </div>
  `;

  return deliverEmail({
    to: params.toEmail,
    subject,
    text,
    html,
  });
}

export async function sendNewLeadNotificationEmail(params: {
  leadId: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  country?: string;
  service: string;
  budget: string;
  sourcePage: string;
  message: string;
  adminUrl: string;
}): Promise<{ success: boolean; error?: string }> {
  const adminEmail = process.env.ADMIN_EMAIL || "rjaahmad60@gmail.com";
  const subject = `[New Lead] ${params.name} — ${params.service}`;

  const text = [
    `New inquiry received from ${params.name} (${params.email})`,
    `Service: ${params.service}`,
    `Budget: ${params.budget}`,
    `Company: ${params.company || "Individual"}`,
    `Country: ${params.country || "Not specified"}`,
    `Phone: ${params.phone || "Not provided"}`,
    `Source: ${params.sourcePage}`,
    "",
    params.message,
    "",
    `Open Lead: ${params.adminUrl}`,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0B111E; color: #F1F4F8; padding: 32px 20px;">
      <div style="max-width: 600px; margin: 0 auto; background: #101722; border: 1px solid #1E293B; border-radius: 14px; overflow: hidden;">
        <div style="padding: 20px 24px; border-bottom: 1px solid #1E293B; background: #161E35;">
          <span style="font-weight: 700; font-size: 15px; color: #FFFFFF;">FAYVION AI</span>
          <span style="float: right; font-size: 12px; color: #00D4FF; font-family: monospace;">New Inquiry</span>
        </div>
        <div style="padding: 24px; font-size: 14px; line-height: 1.6; color: #E2E8F0;">
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(params.name)}</p>
          <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(params.email)} ${params.phone ? `(${escapeHtml(params.phone)})` : ""}</p>
          <p style="margin: 0 0 8px;"><strong>Company:</strong> ${escapeHtml(params.company || "Individual")}</p>
          <p style="margin: 0 0 8px;"><strong>Location:</strong> ${escapeHtml(params.country || "Not specified")}</p>
          <p style="margin: 0 0 8px;"><strong>Service:</strong> ${escapeHtml(params.service)}</p>
          <p style="margin: 0 0 8px;"><strong>Budget:</strong> ${escapeHtml(params.budget)}</p>
          <p style="margin: 0 0 16px;"><strong>Source:</strong> ${escapeHtml(params.sourcePage)}</p>
          <div style="background: #0B111E; border: 1px solid #1E293B; border-radius: 10px; padding: 16px; white-space: pre-wrap; margin-bottom: 20px;">${escapeHtml(params.message)}</div>
          <a href="${escapeHtml(params.adminUrl)}" style="display: inline-block; background: #287BFF; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 13px; padding: 10px 18px; border-radius: 8px;">
            Open in Admin Portal →
          </a>
        </div>
      </div>
    </div>
  `;

  return deliverEmail({
    to: adminEmail,
    replyTo: params.email,
    subject,
    text,
    html,
  });
}
