import dbConnect from "@/lib/mongodb";
import AuditLog from "@/models/AuditLog";

export async function logAudit(params: {
  session: any;
  action: string;
  targetType: "lead" | "user" | "blog";
  targetId: string;
  details?: Record<string, any>;
}) {
  try {
    await dbConnect();
    await AuditLog.create({
      actorId: params.session?.user?.id || "unknown",
      actorEmail: params.session?.user?.email || "unknown",
      actorRole: params.session?.user?.role || "unknown",
      action: params.action,
      targetType: params.targetType,
      targetId: params.targetId,
      details: params.details,
    });
  } catch (err) {
    // Never fail a user request if audit logging fails
    console.error("Audit log error:", err);
  }
}
