import { NextResponse } from "next/server";
import { requireActiveSession } from "@/lib/session-guard";
import { revalidatePath } from "next/cache";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { authOptions } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { sendThreadedReplyEmail, type EmailAttachmentInput } from "@/lib/email";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB per file
const MAX_TOTAL_SIZE = 20 * 1024 * 1024; // 20 MB total

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    let session;
    try {
      session = await requireActiveSession();
    } catch {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const formData = await req.formData();
    const text = String(formData.get("text") || "").trim();
    const rawSubject = String(formData.get("subject") || "").trim();
    const files = formData
      .getAll("files")
      .filter((item): item is File => item instanceof File && item.size > 0);

    if (!text && files.length === 0) {
      return NextResponse.json(
        { success: false, error: "Please write a message or attach a file." },
        { status: 400 }
      );
    }

    let totalSize = 0;
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { success: false, error: `"${file.name}" exceeds the 10 MB per-file limit.` },
          { status: 400 }
        );
      }
      totalSize += file.size;
    }
    if (totalSize > MAX_TOTAL_SIZE) {
      return NextResponse.json(
        { success: false, error: "Total attachment size cannot exceed 20 MB." },
        { status: 400 }
      );
    }

    await dbConnect();
    const contact = await Contact.findById(id);
    if (!contact) {
      return NextResponse.json({ success: false, error: "Inquiry not found." }, { status: 404 });
    }
    const assignedList = Array.isArray(contact.assignedTo)
      ? contact.assignedTo
      : contact.assignedTo
      ? [contact.assignedTo]
      : [];
    const hasAccess =
      session.user.role === "admin" ||
      assignedList.some(
        (a: any) =>
          a.userId === session.user.id ||
          (session.user.email && a.email?.toLowerCase() === session.user.email.toLowerCase())
      );
    if (!hasAccess) {
      return NextResponse.json(
        { success: false, error: "Forbidden: Lead not assigned to you." },
        { status: 403 }
      );
    }

    const shortId = contact._id.toString().slice(-8).toUpperCase();
    const subject =
      rawSubject ||
      `Re: ${contact.service.split("-").join(" ")} Inquiry — FAYVION AI [#${shortId}]`;

    // Save uploaded files in private storage (served via authenticated proxy route)
    const uploadDir = path.join(process.cwd(), ".private_uploads", "inquiries", id);
    if (files.length > 0) {
      await mkdir(uploadDir, { recursive: true });
    }

    const emailAttachments: EmailAttachmentInput[] = [];
    const savedAttachments: {
      filename: string;
      contentType: string;
      size: number;
      url: string;
    }[] = [];

    for (const file of files) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storedName = `${Date.now()}-${safeName}`;
      await writeFile(path.join(uploadDir, storedName), buffer);

      const contentType = file.type || "application/octet-stream";
      emailAttachments.push({
        filename: file.name,
        content: buffer,
        contentType,
      });
      savedAttachments.push({
        filename: file.name,
        contentType,
        size: file.size,
        url: `/api/admin/files/inquiries/${id}/${storedName}`,
      });
    }

    const existingMessages = contact.messages || [];
    const previousMessageIds = existingMessages
      .map((m: any) => m.messageId)
      .filter(Boolean) as string[];
    const lastMessageId = previousMessageIds[previousMessageIds.length - 1];
    const senderName = session.user?.name || "FAYVION AI Team";

    const sendResult = await sendThreadedReplyEmail({
      toEmail: contact.email,
      clientName: contact.name,
      subject,
      text: text || "(See attached files)",
      senderName,
      shortId,
      inReplyTo: lastMessageId,
      references: previousMessageIds,
      attachments: emailAttachments,
    });

    const newAdminMessage = {
      sender: "admin" as const,
      authorName: senderName,
      authorEmail: sendResult.fromEmail,
      subject,
      text: text || "(Sent attachments)",
      messageId: sendResult.messageId,
      inReplyTo: lastMessageId,
      deliveryStatus: sendResult.success ? ("sent" as const) : ("failed" as const),
      deliveryError: sendResult.error,
      attachments: savedAttachments,
      createdAt: new Date(),
    };

    const messagesToPush: any[] = [];
    // Ensure client's original inquiry is always the first message in the thread
    if (existingMessages.length === 0) {
      messagesToPush.push({
        sender: "client",
        authorName: contact.name,
        authorEmail: contact.email,
        subject: `${contact.service.split("-").join(" ")} Inquiry`,
        text: contact.message,
        deliveryStatus: "received",
        createdAt: contact.createdAt,
      });
    }
    messagesToPush.push(newAdminMessage);

    const nextStatus =
      sendResult.success && contact.status === "new" ? "contacted" : contact.status;

    await Contact.findByIdAndUpdate(id, {
      $push: { messages: { $each: messagesToPush } },
      $set: { status: nextStatus },
    });

    revalidatePath(`/admin/contact/${id}`);
    revalidatePath("/admin/contact");

    if (!sendResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: sendResult.error || "Email delivery failed",
          savedToThread: true,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      provider: sendResult.provider,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to send reply" },
      { status: 500 }
    );
  }
}
