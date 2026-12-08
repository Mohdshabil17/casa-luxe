// Server-protected /admin page: blocks non-admins on the server and loads leads + products.

export const instant = false;

import { redirect } from "next/navigation";
import {
  AdminDashboard,
  type AdminLeadRow,
  type AdminProductRow,
} from "@/components/AdminDashboard";
import { requireAdminUser } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const admin = await requireAdminUser();
  if (!admin) {
    redirect("/admin/login");
  }

  const supabase = createSupabaseAdminClient();

  const [{ data: rawLeads }, { data: rawProducts }] = await Promise.all([
    supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200),
    supabase
      .from("products")
      .select("id, name, category, slug, edition, starting_price_label, description, is_active")
      .order("created_at", { ascending: false }),
  ]);

  const leadsWithSignedPhotos: AdminLeadRow[] = await Promise.all(
    (rawLeads ?? []).map(async (row) => {
      const paths = Array.isArray(row.photo_urls)
        ? (row.photo_urls as string[])
        : [];
      const signedUrls: string[] = [];

      for (const path of paths) {
        const { data: signed } = await supabase.storage
          .from("lead-photos")
          .createSignedUrl(path, 3600);
        if (signed?.signedUrl) {
          signedUrls.push(signed.signedUrl);
        }
      }

      return {
        id: row.id as string,
        created_at: row.created_at as string,
        name: row.name as string,
        phone: row.phone as string,
        email: (row.email as string | null) ?? null,
        property_type: (row.property_type as string | null) ?? null,
        area: (row.area as string | null) ?? null,
        need: row.need as string,
        timing: (row.timing as string | null) ?? null,
        message: (row.message as string | null) ?? null,
        signedPhotoUrls: signedUrls,
        source: (row.source as string | null) ?? null,
        utm_source: (row.utm_source as string | null) ?? null,
        utm_campaign: (row.utm_campaign as string | null) ?? null,
        utm_content: (row.utm_content as string | null) ?? null,
        status: row.status as AdminLeadRow["status"],
        notes: (row.notes as string | null) ?? "",
      };
    })
  );

  return (
    <AdminDashboard
      adminEmail={admin.email}
      initialLeads={leadsWithSignedPhotos}
      initialProducts={(rawProducts ?? []) as AdminProductRow[]}
    />
  );
}
