import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { verifyPassword } from "@/lib/password";
import { checkRateLimit } from "@/lib/rate-limit";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Admin Portal",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "admin@fayvionai.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password;

        if (!email || !password) return null;

        const rate = checkRateLimit(`login:${email}`, 10, 5 * 60_000);

        if (!rate.allowed) {
          return null;
        }

        const ADMIN_EMAIL = process.env.ADMIN_EMAIL?.trim().toLowerCase();
        const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

        // 1. Super Admin from environment variables
        if (ADMIN_EMAIL && ADMIN_PASSWORD && email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          return {
            id: "env-admin",
            name: "Admin",
            email: ADMIN_EMAIL,
            role: "admin",
            mustChangePassword: false,
          };
        }

        // 2. Employee / DB-backed user
        await dbConnect();
        const user = await User.findOne({ email });

        if (!user || !user.isActive) {
          return null;
        }

        const isValid = verifyPassword(password, user.passwordHash);

        if (!isValid) {
          return null;
        }

        await User.findByIdAndUpdate(user._id, { lastLoginAt: new Date() });

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          mustChangePassword: Boolean(user.mustChangePassword),
        };
      },
    }),
  ],
  pages: {
    signIn: "/admin/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.mustChangePassword = user.mustChangePassword;
      }

      if (trigger === "update" && typeof session?.mustChangePassword === "boolean") {
        token.mustChangePassword = session.mustChangePassword;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

        const isEnvAdmin =
          Boolean(adminEmail) && session.user.email?.trim().toLowerCase() === adminEmail;

        session.user.id = token.id || (isEnvAdmin ? "env-admin" : "");
        session.user.role = isEnvAdmin ? "admin" : token.role || "employee";
        session.user.mustChangePassword = isEnvAdmin ? false : Boolean(token.mustChangePassword);
      }

      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
