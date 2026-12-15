import { NextResponse } from "next/server";
import { z } from "zod";
import { createSubmission } from "@/app/actions/contact";
import { sendNewLeadNotificationEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";
import { SITE_CONFIG } from "@/constants/site";

const contactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  phone: z.string().max(40).optional(),
  company: z.string().max(120).optional(),
  country: z.string().max(100).optional(),
  service: z.string().min(1).max(120),
  budget: z.string().min(1).max(80),
  message: z.string().min(10).max(5000),
  sourcePage: z.string().max(200).default("/"),
  honeypot: z.string().max(0).optional(),
});

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    const rate = checkRateLimit(`contact:${ip}`, 5, 60_000);

    if (!rate.allowed) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please try again shortly." },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body = await req.json();
    const validatedData = contactSchema.parse(body);

    if (validatedData.honeypot) {
      return NextResponse.json({ success: true, message: "Transmission received" });
    }

    const result = await createSubmission(validatedData);

    if (!result.success || !result.id) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    const baseUrl = process.env.NEXTAUTH_URL || SITE_CONFIG.url || "http://localhost:3000";
    const adminUrl = `${baseUrl.replace(/\/$/, "")}/admin/contact/${result.id}`;

    await sendNewLeadNotificationEmail({
      leadId: result.id,
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      company: validatedData.company,
      country: validatedData.country,
      service: validatedData.service,
      budget: validatedData.budget,
      sourcePage: validatedData.sourcePage,
      message: validatedData.message,
      adminUrl,
    });

    return NextResponse.json({ success: true, id: result.id }, { status: 200 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed" }, { status: 400 });
    }

    return NextResponse.json(
      { success: false, error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
