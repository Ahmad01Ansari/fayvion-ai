import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

    const isEnvAdmin =
      Boolean(adminEmail) && token?.email?.toString().trim().toLowerCase() === adminEmail;

    const isAdmin = token?.role === "admin" || isEnvAdmin;

    // 1. Force first-login password change before accessing any other admin route
    if (token?.mustChangePassword && !isEnvAdmin && pathname !== "/admin/change-password") {
      return NextResponse.redirect(new URL("/admin/change-password", req.url));
    }

    // 2. Restrict /admin/team strictly to admin role
    if (pathname.startsWith("/admin/team") && !isAdmin) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/admin/login",
    },
  }
);

export const config = {
  matcher: [
    "/admin",
    "/admin/blog/:path*",
    "/admin/contact/:path*",
    "/admin/team/:path*",
    "/admin/change-password",
    "/admin/dashboard/:path*",
    "/admin/settings/:path*",
  ],
};
