import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { ChangePasswordClient } from "./ChangePasswordClient";

export const metadata = {
  title: "Set Password | FAYVION AI Admin",
};

export default async function ChangePasswordPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/admin/login");
  }

  return <ChangePasswordClient email={session.user.email || ""} />;
}
