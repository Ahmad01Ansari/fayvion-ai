import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function requireActiveSession() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    throw new Error("Unauthorized");
  }

  if (session.user.id && session.user.id !== "env-admin") {
    await dbConnect();
    const user = await User.findById(session.user.id).select("isActive role");

    if (!user || !user.isActive) {
      throw new Error("Account deactivated");
    }
  }

  return session;
}

export async function getOptionalActiveSession() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) return null;

  if (session.user.id && session.user.id !== "env-admin") {
    await dbConnect();
    const user = await User.findById(session.user.id).select("isActive");

    if (!user || !user.isActive) return null;
  }

  return session;
}
