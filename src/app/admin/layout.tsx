import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  return (
    <AdminShell
      userRole={session?.user?.role || "employee"}
      userName={session?.user?.name || "Team Member"}
      userEmail={session?.user?.email || ""}
    >
      {children}
    </AdminShell>
  );
}
