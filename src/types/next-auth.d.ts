import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: "admin" | "employee";
      mustChangePassword: boolean;
    };
  }

  interface User {
    id: string;
    name?: string | null;
    email?: string | null;
    role: "admin" | "employee";
    mustChangePassword: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "admin" | "employee";
    mustChangePassword: boolean;
  }
}
