import { getServerSession } from "next-auth";
import { notFound, redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { getPortfolioById } from "@/app/actions/portfolio";
import PortfolioFormClient from "../../components/PortfolioFormClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Edit Portfolio Project | FAYVION AI Admin",
};

export default async function EditPortfolioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const { data: project } = await getPortfolioById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-semibold text-text-high tracking-tight">
          Edit Portfolio Project
        </h1>
        <p className="text-sm text-text-low mt-1">
          Update domain details, slideshow images, demo video links, and PDF briefs.
        </p>
      </div>
      <PortfolioFormClient mode="edit" initialData={project} />
    </div>
  );
}
