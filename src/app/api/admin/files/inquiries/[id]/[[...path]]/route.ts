import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { readFile, stat } from "fs/promises";
import path from "path";
import { authOptions } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";
import User from "@/models/User";

const MIME_BY_EXT = new Map<string, string>([
  [".pdf", "application/pdf"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".gif", "image/gif"],
  [".txt", "text/plain; charset=utf-8"],
  [".csv", "text/csv; charset=utf-8"],
  [".json", "application/json"],
  [".zip", "application/zip"],
]);

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string; path?: string[] }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, path: segments = [] } = await context.params;

    if (!id || segments.length === 0 || segments.length > 2) {
      return NextResponse.json({ error: "Invalid file path" }, { status: 400 });
    }

    await dbConnect();

    // Live isActive check for DB-backed users
    if (session.user.id !== "env-admin") {
      const user = await User.findById(session.user.id).select("isActive role");

      if (!user || !user.isActive) {
        return NextResponse.json({ error: "Account deactivated" }, { status: 403 });
      }
    }

    const contact = await Contact.findById(id);

    if (!contact) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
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
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const baseDir = path.resolve(process.cwd(), ".private_uploads", "inquiries", id);
    const targetPath = path.resolve(baseDir, ...segments);

    if (!targetPath.startsWith(baseDir + path.sep)) {
      return NextResponse.json({ error: "Invalid path" }, { status: 400 });
    }

    const info = await stat(targetPath).catch(() => null);

    if (!info || !info.isFile()) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const fileBuffer = await readFile(targetPath);
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_BY_EXT.get(ext) || "application/octet-stream";
    const filename = path.basename(targetPath).replace(/^\d+-/, "");

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `inline; filename="${filename.replace(/"/g, "")}"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to read file" },
      { status: 500 }
    );
  }
}
