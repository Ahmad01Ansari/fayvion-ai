"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { hashPassword } from "@/lib/password";
import { sendEmployeeInviteEmail } from "@/lib/email";
import { SITE_CONFIG } from "@/constants/site";
import { logAudit } from "@/lib/audit";

const createEmployeeSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  tempPassword: z.string().min(6, "Default password must be at least 6 characters"),
});

async function verifyAdminSession() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    throw new Error("Unauthorized");
  }

  if (session.user.role !== "admin") {
    throw new Error("Forbidden: Admin access required");
  }

  return session;
}

export async function getTeamMembers() {
  try {
    await verifyAdminSession();
    await dbConnect();
    const users = await User.find({}, { passwordHash: 0 }).sort({ createdAt: -1 });

    return { success: true, data: JSON.parse(JSON.stringify(users)) };
  } catch (error: any) {
    return { success: false, error: error.message, data: [] };
  }
}

export async function createEmployeeAccount(payload: {
  name: string;
  email: string;
  tempPassword: string;
}) {
  try {
    const session = await verifyAdminSession();
    const parsed = createEmployeeSchema.parse(payload);
    const email = parsed.email.trim().toLowerCase();

    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

    if (adminEmail && email === adminEmail) {
      return {
        success: false,
        error: "This email belongs to the Super Admin account.",
      };
    }

    await dbConnect();
    const existing = await User.findOne({ email });

    if (existing) {
      return {
        success: false,
        error: "An employee account with this email already exists.",
      };
    }

    const passwordHash = hashPassword(parsed.tempPassword);

    const created = await User.create({
      name: parsed.name.trim(),
      email,
      passwordHash,
      role: "employee",
      mustChangePassword: true,
      isActive: true,
      createdBy: session.user.email || "Admin",
    });

    await logAudit({
      session,
      action: "user.created",
      targetType: "user",
      targetId: created._id.toString(),
      details: { email, role: "employee" },
    });

    const baseUrl = process.env.NEXTAUTH_URL || SITE_CONFIG.url || "http://localhost:3000";
    const loginUrl = `${baseUrl.replace(/\/$/, "")}/admin/login`;

    const mailRes = await sendEmployeeInviteEmail({
      toEmail: email,
      employeeName: parsed.name.trim(),
      tempPassword: parsed.tempPassword,
      loginUrl,
      invitedBy: session.user.name || "FAYVION AI Admin",
    });

    revalidatePath("/admin/team");

    return {
      success: true,
      emailSent: mailRes.success,
      emailError: mailRes.error,
    };
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.issues[0].message };
    }

    return { success: false, error: error.message || "Failed to create account" };
  }
}

export async function toggleEmployeeActive(id: string, isActive: boolean) {
  try {
    const session = await verifyAdminSession();
    await dbConnect();
    await User.findByIdAndUpdate(id, { isActive });
    await logAudit({
      session,
      action: isActive ? "user.activated" : "user.deactivated",
      targetType: "user",
      targetId: id,
    });
    revalidatePath("/admin/team");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to update account" };
  }
}

export async function deleteEmployeeAccount(id: string) {
  try {
    const session = await verifyAdminSession();
    await dbConnect();
    await User.findByIdAndDelete(id);
    await logAudit({
      session,
      action: "user.deleted",
      targetType: "user",
      targetId: id,
    });
    revalidatePath("/admin/team");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to delete account" };
  }
}

export async function changeOwnPassword(payload: { newPassword: string }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || !session.user.email) {
      return { success: false, error: "Unauthorized" };
    }

    if (session.user.id === "env-admin") {
      return {
        success: false,
        error: "Super Admin password is managed in environment configuration.",
      };
    }

    const newPassword = payload.newPassword?.trim();

    if (!newPassword || newPassword.length < 8) {
      return {
        success: false,
        error: "New password must be at least 8 characters.",
      };
    }

    await dbConnect();
    const passwordHash = hashPassword(newPassword);

    const updated = await User.findByIdAndUpdate(
      session.user.id,
      { passwordHash, mustChangePassword: false },
      { new: true }
    );

    if (!updated) {
      return { success: false, error: "User account not found." };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/team");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to update password" };
  }
}
