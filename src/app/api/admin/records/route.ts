import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

const ALLOWED_TABLES = new Set([
  "site_settings",
  "hero_banners",
  "homepage_sections",
  "navigation_items",
  "initiatives",
  "campaigns",
  "donations",
  "volunteer_applications",
  "trustees",
  "impact_statistics",
  "impact_stories",
  "events",
  "gallery_images",
  "videos",
  "blog_posts",
  "testimonials",
  "partners",
  "contact_inquiries",
  "newsletter_subscribers",
  "downloadable_documents",
  "legal_pages",
  "seo_metadata",
  "audit_logs",
]);

async function authorizeAdmin(table: string) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: "Supabase not configured", status: 503 };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized", status: 401 };

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Service key unavailable", status: 500 };

  const { data: profile } = await admin
    .from("profiles")
    .select("id, email, is_active, admin_roles(name)")
    .eq("id", user.id)
    .single();

  const roleName = (profile?.admin_roles as { name?: string } | null)?.name;
  if (!profile?.is_active || !roleName) {
    return { error: "Forbidden", status: 403 };
  }

  // Basic RBAC check
  if (roleName !== "super_admin") {
    if (
      table === "donations" &&
      roleName !== "finance_manager"
    ) {
      return { error: "Finance Manager or Super Admin required", status: 403 };
    }
    if (
      table === "volunteer_applications" &&
      roleName !== "volunteer_coordinator"
    ) {
      return { error: "Volunteer Coordinator or Super Admin required", status: 403 };
    }
  }

  return { admin, user, roleName };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const table = searchParams.get("table") || "";
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Invalid module" }, { status: 400 });
  }

  const auth = await authorizeAdmin(table);
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { data, error } = await auth.admin
    .from(table)
    .select("*")
    .limit(100);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ rows: data || [] });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { table, action, id, payload } = body;

    if (!ALLOWED_TABLES.has(table)) {
      return NextResponse.json({ error: "Invalid module" }, { status: 400 });
    }

    const auth = await authorizeAdmin(table);
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    let result;
    if (action === "create") {
      result = await auth.admin.from(table).insert(payload).select().single();
    } else if (action === "update" && id) {
      result = await auth.admin
        .from(table)
        .update(payload)
        .eq("id", id)
        .select()
        .single();
    } else if (action === "delete" && id) {
      result = await auth.admin.from(table).delete().eq("id", id);
    } else {
      return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
    }

    if (result.error) {
      return NextResponse.json({ error: result.error.message }, { status: 500 });
    }

    // Record audit log
    await auth.admin.from("audit_logs").insert({
      actor_id: auth.user.id,
      actor_email: auth.user.email,
      action: `${action}_${table}`,
      entity_type: table,
      entity_id: id || result.data?.id || null,
      details: payload || {},
    });

    return NextResponse.json({ ok: true, data: result.data });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
