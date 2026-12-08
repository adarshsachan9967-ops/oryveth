import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({
      configured: false,
      authenticated: false,
      metrics: {
        verifiedDonationsTotal: 0,
        donationsCount: 0,
        volunteersCount: 0,
        inquiriesCount: 0,
        campaignsCount: 0,
        eventsCount: 0,
        articlesCount: 6,
        subscribersCount: 0,
      },
    });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { configured: true, authenticated: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const admin = createAdminSupabaseClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin client unavailable" }, { status: 500 });
  }

  // Verify user has an active admin role
  const { data: profile } = await admin
    .from("profiles")
    .select("id, full_name, email, is_active, admin_roles(name, display_name)")
    .eq("id", user.id)
    .single();

  if (!profile || !profile.is_active || !profile.admin_roles) {
    return NextResponse.json(
      { configured: true, authenticated: true, authorized: false, error: "Insufficient permissions" },
      { status: 403 }
    );
  }

  const [
    donationsRes,
    volunteersRes,
    inquiriesRes,
    campaignsRes,
    eventsRes,
    articlesRes,
    subscribersRes,
  ] = await Promise.all([
    admin.from("donations").select("amount, status"),
    admin.from("volunteer_applications").select("id", { count: "exact", head: true }),
    admin.from("contact_inquiries").select("id", { count: "exact", head: true }),
    admin.from("campaigns").select("id", { count: "exact", head: true }).eq("status", "active"),
    admin.from("events").select("id", { count: "exact", head: true }).eq("is_published", true),
    admin.from("blog_posts").select("id", { count: "exact", head: true }).eq("is_published", true),
    admin.from("newsletter_subscribers").select("id", { count: "exact", head: true }).eq("status", "active"),
  ]);

  const verifiedDonations = (donationsRes.data || []).filter(
    (d) => d.status === "verified"
  );
  const verifiedTotal = verifiedDonations.reduce(
    (acc, d) => acc + Number(d.amount || 0),
    0
  );

  return NextResponse.json({
    configured: true,
    authenticated: true,
    authorized: true,
    profile,
    metrics: {
      verifiedDonationsTotal: verifiedTotal,
      donationsCount: verifiedDonations.length,
      volunteersCount: volunteersRes.count || 0,
      inquiriesCount: inquiriesRes.count || 0,
      campaignsCount: campaignsRes.count || 0,
      eventsCount: eventsRes.count || 0,
      articlesCount: articlesRes.count || 0,
      subscribersCount: subscribersRes.count || 0,
    },
  });
}
