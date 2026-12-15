import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import crypto from "crypto";
import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { stripQuotedReply } from "@/lib/email";

function extractEmailAddress(raw: string): string {
  const match = raw.match(/<([^>]+)>/);

  return (match ? match[1] : raw).trim().toLowerCase();
}

function safeSecretEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);

  if (bufA.length !== bufB.length) return false;

  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(req: Request) {
  try {
    const webhookSecret = process.env.EMAIL_WEBHOOK_SECRET;

    if (!webhookSecret) {
      return NextResponse.json(
        { error: "Inbound email webhook is not configured" },
        { status: 503 }
      );
    }

    const authHeader = req.headers.get("authorization") || "";
    const headerSecret = req.headers.get("x-webhook-secret") || "";
    const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const provided = headerSecret || bearer;

    if (!provided || !safeSecretEqual(provided, webhookSecret)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const payload = body?.data || body;

    const fromRaw = payload?.from || payload?.sender || "";
    const toRaw = Array.isArray(payload?.to) ? payload.to[0] : payload?.to || "";
    const subject = payload?.subject || "";
    const rawText = payload?.text || payload?.plain || "";
    const messageId = payload?.messageId || payload?.headers?.["message-id"] || `wh-${Date.now()}`;
    const inReplyTo = payload?.inReplyTo || payload?.headers?.["in-reply-to"];

    if (!fromRaw || !rawText) {
      return NextResponse.json({ error: "Missing from or text payload" }, { status: 400 });
    }

    const fromEmail = extractEmailAddress(fromRaw);
    await dbConnect();

    let contact: any = null;

    // 1. Match plus-addressed reply+<id>@
    const plusMatch = String(toRaw).match(/\+([a-f0-9]{24})@/i);

    if (plusMatch) {
      contact = await Contact.findById(plusMatch[1]);
    }

    // 2. Match In-Reply-To header
    if (!contact && inReplyTo) {
      contact = await Contact.findOne({ "messages.messageId": inReplyTo });
    }

    // 3. Fallback: match latest inquiry from sender's email
    if (!contact) {
      contact = await Contact.findOne({ email: fromEmail }).sort({ createdAt: -1 });
    }

    if (!contact) {
      return NextResponse.json({ error: "No matching inquiry found" }, { status: 404 });
    }

    const alreadyExists = (contact.messages || []).some((m: any) => m.messageId === messageId);

    if (alreadyExists) {
      return NextResponse.json({ success: true, deduplicated: true });
    }

    const cleanedText = stripQuotedReply(rawText);
    await Contact.findByIdAndUpdate(contact._id, {
      $push: {
        messages: {
          sender: "client",
          authorName: contact.name,
          authorEmail: fromEmail,
          subject,
          text: cleanedText,
          messageId,
          inReplyTo,
          deliveryStatus: "received",
          createdAt: new Date(),
        },
      },
    });

    revalidatePath(`/admin/contact/${contact._id}`);
    revalidatePath("/admin/contact");

    return NextResponse.json({ success: true, contactId: contact._id.toString() });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Inbound webhook processing failed" },
      { status: 500 }
    );
  }
}
