import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { getTeamMembers } from "@/app/actions/team";
import { TeamManagementClient } from "./TeamManagementClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Team Management | FAYVION AI Admin",
};

export default async function AdminTeamPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  if (session.user.role !== "admin") {
    redirect("/admin");
  }

  const { data: members = [] } = await getTeamMembers();

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-6xl mx-auto">
      <div className="mb-8">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-xs text-text-low hover:text-accent-neon transition-colors mb-4"
        >
          <ArrowLeft size={14} />
          Back to Dashboard
        </Link>

        <h1 className="text-3xl font-display font-semibold text-text-high tracking-tight">
          Team Management
        </h1>
        <p className="mt-1 text-sm text-text-low">
          Create employee accounts, manage access, and onboard team members to the Admin Portal.
        </p>
      </div>

      <TeamManagementClient initialMembers={members} />
    </div>
  );
}
