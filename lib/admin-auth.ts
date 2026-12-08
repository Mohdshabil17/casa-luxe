// Server-side admin verification using Supabase Auth + admin_users allowlist.
import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface AdminUser {
  id: string;
  email: string;
}

export async function requireAdminUser(): Promise<AdminUser | null> {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return null;
    }

    const { data: adminRow, error: adminError } = await supabase
      .from("admin_users")
      .select("id, email")
      .eq("id", user.id)
      .maybeSingle();

    if (adminError || !adminRow) {
      return null;
    }

    return {
      id: adminRow.id as string,
      email: adminRow.email as string,
    };
  } catch {
    return null;
  }
}
