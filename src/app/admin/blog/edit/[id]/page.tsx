import { getBlogById } from "@/app/actions/blog";
import { notFound, redirect } from "next/navigation";
import BlogForm from "../../components/BlogForm";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const metadata = {
  title: "Edit Article | FAYVION AI Admin",
};

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const { data: blog, success } = await getBlogById(id);

  if (!success || !blog) {
    notFound();
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <BlogForm initialData={blog} isEdit={true} blogId={id} />
    </div>
  );
}
