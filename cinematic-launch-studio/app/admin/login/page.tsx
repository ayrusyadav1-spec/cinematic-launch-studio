import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { LoginForm } from "@/components/admin/LoginForm";

export default function AdminLoginPage() {
  const session = getAdminSession();

  if (session) {
    redirect("/admin");
  }

  return <LoginForm />;
}
