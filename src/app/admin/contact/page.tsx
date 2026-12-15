import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getSubmissions } from "@/app/actions/contact";
import { getTeamMembers } from "@/app/actions/team";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminContactListClient } from "./AdminContactListClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Leads & Inquiries | FAYVION AI Admin",
};

export default async function ContactListPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  const isAdmin = session.user.role === "admin";

  const [{ data: submissions = [] }, teamResult] = await Promise.all([
    getSubmissions(),
    isAdmin ? getTeamMembers() : Promise.resolve({ data: [] }),
  ]);

  const employees = teamResult?.data || [];

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto">
      <div className="mb-8">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-xs text-text-low hover:text-accent-neon transition-colors mb-4"
        >
          <ArrowLeft size={14} />
          Back to Dashboard
        </Link>

        <h1 className="text-3xl font-display font-semibold text-text-high tracking-tight">
          {isAdmin ? "Leads & Client Inquiries" : "My Assigned Leads"}
        </h1>
        <p className="mt-1 text-sm text-text-low">
          {isAdmin
            ? `Assign leads to employees, track pipeline stages, and manage conversations (${submissions.length} total).`
            : `Showing ${submissions.length} lead(s) assigned to you.`}
        </p>
      </div>

      <AdminContactListClient
        submissions={submissions}
        isAdmin={isAdmin}
        employees={employees}
      />
    </div>
  );
}
