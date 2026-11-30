import { NextResponse } from "next/server";
import { requireActiveSession } from "@/lib/session-guard";
import { revalidatePath } from "next/cache";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { authOptions } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";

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
    const files = formData
      .getAll("files")
      .filter((item): item is File => item instanceof File && item.size > 0);

    if (!text && files.length === 0) {
      return NextResponse.json(
        { success: false, error: "Please write a note or attach a file." },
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

    const uploadDir = path.join(process.cwd(), ".private_uploads", "inquiries", id, "notes");
    if (files.length > 0) {
      await mkdir(uploadDir, { recursive: true });
    }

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

      savedAttachments.push({
        filename: file.name,
        contentType: file.type || "application/octet-stream",
        size: file.size,
        url: `/api/admin/files/inquiries/${id}/notes/${storedName}`,
      });
    }

    const author = session.user?.name || "Admin";
    await Contact.findByIdAndUpdate(id, {
      $push: {
        notes: {
          text: text || "(Attached files)",
          author,
          attachments: savedAttachments,
          createdAt: new Date(),
        },
      },
    });

    revalidatePath(`/admin/contact/${id}`);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to save note" },
      { status: 500 }
    );
  }
}
