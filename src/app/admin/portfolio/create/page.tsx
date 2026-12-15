import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import PortfolioFormClient from "../components/PortfolioFormClient";

export const metadata = {
  title: "Add Portfolio Project | FAYVION AI Admin",
};

export default async function CreatePortfolioPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-semibold text-text-high tracking-tight">
          Add Portfolio Project
        </h1>
        <p className="text-sm text-text-low mt-1">
          Create a new domain showcase with slideshows, demo videos, and PDF briefs.
        </p>
      </div>
      <PortfolioFormClient mode="create" />
    </div>
  );
}
