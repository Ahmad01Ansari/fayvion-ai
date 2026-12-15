import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { CreateBlogForm } from "./CreateBlogForm";

export const metadata = {
  title: "New Article | FAYVION AI Admin",
};

export default async function CreateBlogPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <CreateBlogForm />
    </div>
  );
}
