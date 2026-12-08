// Admin login page that redirects to /admin if already authenticated as an admin.

export const instant = false;

import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { requireAdminUser } from "@/lib/admin-auth";

export default async function AdminLoginPage() {
  const admin = await requireAdminUser();
  if (admin) {
    redirect("/admin");
  }

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 flex items-center justify-center">
      <AdminLoginForm />
    </div>
  );
}
