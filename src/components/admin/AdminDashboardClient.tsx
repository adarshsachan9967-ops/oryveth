"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Settings,
  Image as ImageIcon,
  Compass,
  Heart,
  Users,
  FileText,
  Mail,
  Shield,
  Calendar,
  BookOpen,
  Award,
  Search,
  LogOut,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lock,
  ExternalLink,
  Layers,
  Upload,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

type ModuleKey =
  | "overview"
  | "site_settings"
  | "homepage_sections"
  | "hero_banners"
  | "initiatives"
  | "campaigns"
  | "donations"
  | "volunteer_applications"
  | "trustees"
  | "impact_statistics"
  | "events"
  | "gallery_images"
  | "videos"
  | "blog_posts"
  | "testimonials"
  | "partners"
  | "contact_inquiries"
  | "newsletter_subscribers"
  | "downloadable_documents"
  | "legal_pages"
  | "seo_metadata"
  | "audit_logs";

const modules: {
  key: ModuleKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { key: "site_settings", label: "Branding & Settings", icon: Settings },
  { key: "homepage_sections", label: "Homepage Sections", icon: Layers },
  { key: "hero_banners", label: "Hero Banners", icon: ImageIcon },
  { key: "initiatives", label: "Initiatives", icon: Compass },
  { key: "campaigns", label: "Campaigns & Causes", icon: Heart },
  { key: "donations", label: "Donations", icon: Heart },
  { key: "volunteer_applications", label: "Volunteers", icon: Users },
  { key: "trustees", label: "Board of Trustees", icon: Award },
  { key: "impact_statistics", label: "Impact Statistics", icon: LayoutDashboard },
  { key: "events", label: "Events", icon: Calendar },
  { key: "gallery_images", label: "Photo Gallery", icon: ImageIcon },
  { key: "videos", label: "Video Gallery", icon: ImageIcon },
  { key: "blog_posts", label: "Blog & News", icon: BookOpen },
  { key: "testimonials", label: "Testimonials", icon: Users },
  { key: "partners", label: "Partners & Reach", icon: Compass },
  { key: "contact_inquiries", label: "Contact Inquiries", icon: Mail },
  { key: "newsletter_subscribers", label: "Newsletter", icon: Mail },
  { key: "downloadable_documents", label: "Documents & Reports", icon: FileText },
  { key: "legal_pages", label: "Legal Pages", icon: Shield },
  { key: "seo_metadata", label: "SEO & Metadata", icon: Settings },
  { key: "audit_logs", label: "Audit Logs", icon: Shield },
];

const defaultHomepageSections = [
  { id: "s1", section_key: "hero_carousel", title: "01. Cinematic Hero Carousel", is_visible: true },
  { id: "s2", section_key: "mission_strip", title: "02. Animated Mission Strip", is_visible: true },
  { id: "s3", section_key: "welcome", title: "03. Welcome to ORYVETH", is_visible: true },
  { id: "s4", section_key: "impact_stats", title: "04. Impact Statistics", is_visible: true },
  { id: "s5", section_key: "initiatives", title: "05. Our Core Initiatives", is_visible: true },
  { id: "s6", section_key: "vision_mission", title: "06. Vision, Mission & Values", is_visible: true },
  { id: "s7", section_key: "featured_causes", title: "07. Featured Causes", is_visible: true },
  { id: "s8", section_key: "video_story", title: "08. Cinematic Video Story", is_visible: true },
  { id: "s9", section_key: "how_we_change", title: "09. How We Create Change", is_visible: true },
  { id: "s10", section_key: "spotlights", title: "10–13. Initiative Spotlights", is_visible: true },
  { id: "s14", section_key: "stories_founder", title: "14–15. Stories of Hope & Founder", is_visible: true },
  { id: "s16", section_key: "volunteer_events", title: "16–17. Volunteer & Events", is_visible: true },
  { id: "s18", section_key: "gallery_reach", title: "18–19. Gallery & Our Reach", is_visible: true },
  { id: "s20", section_key: "csr_transparency", title: "20–22. CSR, Transparency & Testimonials", is_visible: true },
  { id: "s23", section_key: "blog_faq_contact", title: "23–27. Blog, FAQ, CTA, Newsletter & Contact", is_visible: true },
];

export function AdminDashboardClient() {
  const configured = isSupabaseConfigured();
  const [authState, setAuthState] = useState<
    "checking" | "unauthenticated" | "authenticated" | "preview"
  >("checking");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [activeModule, setActiveModule] = useState<ModuleKey>("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [loadingRows, setLoadingRows] = useState(false);
  const [sectionsOrder, setSectionsOrder] = useState(defaultHomepageSections);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [metrics, setMetrics] = useState({
    verifiedDonationsTotal: 0,
    donationsCount: 0,
    volunteersCount: 0,
    inquiriesCount: 0,
    campaignsCount: 0,
    eventsCount: 0,
    articlesCount: 6,
    subscribersCount: 0,
  });

  const checkSession = useCallback(async () => {
    if (!configured) {
      setAuthState("unauthenticated");
      return;
    }
    try {
      const res = await fetch("/api/admin/overview");
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated && data.authorized) {
          setMetrics(data.metrics);
          setAuthState("authenticated");
          return;
        }
      }
      setAuthState("unauthenticated");
    } catch {
      setAuthState("unauthenticated");
    }
  }, [configured]);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const fetchModuleRows = useCallback(
    async (mod: ModuleKey) => {
      if (
        authState !== "authenticated" ||
        mod === "overview" ||
        mod === "homepage_sections"
      ) {
        return;
      }
      setLoadingRows(true);
      try {
        const res = await fetch(`/api/admin/records?table=${mod}`);
        if (res.ok) {
          const data = await res.json();
          setRows(data.rows || []);
        }
      } finally {
        setLoadingRows(false);
      }
    },
    [authState]
  );

  useEffect(() => {
    fetchModuleRows(activeModule);
  }, [activeModule, fetchModuleRows]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const supabase = createClient();
    if (!supabase) {
      setLoginError("Supabase environment variables are not configured yet.");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setLoginError(error.message);
      return;
    }
    await checkSession();
  };

  const handleLogout = async () => {
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    setAuthState("unauthenticated");
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= sectionsOrder.length) return;
    const copy = [...sectionsOrder];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setSectionsOrder(copy);
  };

  const toggleSectionVisibility = (index: number) => {
    setSectionsOrder((prev) =>
      prev.map((s, i) => (i === index ? { ...s, is_visible: !s.is_visible } : s))
    );
  };

  const handleImageKitUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setUploadError(null);
    setUploadedUrl(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || "Upload failed");
      } else {
        setUploadedUrl(data.file?.url || null);
      }
    } catch {
      setUploadError("Network error during upload.");
    } finally {
      setUploadingImage(false);
    }
  };

  const updateRecordStatus = async (
    table: string,
    id: string,
    status: string
  ) => {
    if (authState !== "authenticated") return;
    await fetch("/api/admin/records", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table,
        action: "update",
        id,
        payload: { status },
      }),
    });
    fetchModuleRows(activeModule);
  };

  if (authState === "checking") {
    return (
      <div className="min-h-screen bg-[#FAF8F1] flex items-center justify-center text-sm text-[#66756F]">
        Verifying admin session...
      </div>
    );
  }

  if (authState === "unauthenticated") {
    return (
      <div className="min-h-screen bg-[#123C32] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-[#FAF8F1] rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <BrandLogo variant="dark" />
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#123C32]/10 text-[#123C32] text-[11px] font-semibold">
              <Lock className="h-3 w-3" />
              Admin CMS
            </span>
          </div>

          <div>
            <h1 className="font-serif text-2xl font-semibold text-[#123C32]">
              Administrator Sign In
            </h1>
            <p className="text-xs text-[#66756F] mt-1">
              Role-based access for Super Admin, Content Manager, Finance
              Manager, and Volunteer Coordinator.
            </p>
          </div>

          {!configured && (
            <div className="p-4 rounded-2xl bg-[#E9B949]/20 border border-[#E9B949] text-xs text-[#172521] space-y-2">
              <p className="font-semibold">Supabase Not Connected Yet</p>
              <p>
                Configure <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
                <code>SUPABASE_SERVICE_ROLE_KEY</code> in{" "}
                <code>.env.local</code>, then run the SQL migrations in{" "}
                <code>supabase/migrations/</code>.
              </p>
              <button
                type="button"
                onClick={() => setAuthState("preview")}
                className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#123C32] text-[#FAF8F1] font-semibold"
              >
                Open Read-Only CMS UI Preview
              </button>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              required
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#123C32]/15 text-sm"
            />
            <input
              required
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#123C32]/15 text-sm"
            />
            {loginError && (
              <p className="text-xs text-red-700 font-medium">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] font-semibold text-sm transition-colors"
            >
              Sign In to Admin Panel
            </button>
          </form>

          <div className="pt-2 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-[#66756F] hover:text-[#123C32]"
            >
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F1] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 bg-[#123C32] text-[#FAF8F1] flex flex-col shrink-0">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <BrandLogo variant="light" />
          <Link
            href="/"
            target="_blank"
            title="View Live Site"
            className="p-2 rounded-lg hover:bg-white/10 text-[#E9B949]"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1 max-h-[45vh] lg:max-h-none">
          {modules.map((m) => {
            const Icon = m.icon;
            const active = activeModule === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setActiveModule(m.key)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#E9B949] text-[#172521] font-semibold"
                    : "text-[#FAF8F1]/80 hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{m.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {authState === "preview" && (
          <div className="mb-6 p-4 rounded-2xl bg-[#E9B949]/25 border border-[#E9B949] text-xs text-[#172521]">
            <strong>Local UI Preview Mode:</strong> Connect Supabase credentials
            and run migrations to enable live database persistence and RBAC.
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#23856D] font-semibold">
              ORYVETH CMS
            </span>
            <h1 className="font-serif text-3xl font-semibold text-[#123C32]">
              {modules.find((m) => m.key === activeModule)?.label}
            </h1>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-[#66756F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              placeholder="Search records..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#123C32]/15 text-xs focus:outline-none focus:border-[#23856D]"
            />
          </div>
        </div>

        {/* Overview Module */}
        {activeModule === "overview" && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 border border-[#123C32]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#123C32]">
                  ImageKit Media Upload (Auto-Compressed → /oryveth)
                </h2>
                <p className="text-xs text-[#66756F] mt-1">
                  Images are automatically resized (max 1920px), compressed to
                  WebP, and saved to the <code>/oryveth</code> folder on ImageKit.
                </p>
                {uploadedUrl && (
                  <p className="text-xs text-[#23856D] font-semibold mt-2 break-all">
                    Uploaded: {uploadedUrl}
                  </p>
                )}
                {uploadError && (
                  <p className="text-xs text-red-700 font-medium mt-2">
                    {uploadError}
                  </p>
                )}
              </div>
              <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] text-xs font-semibold cursor-pointer shrink-0">
                <Upload className="h-4 w-4" />
                <span>{uploadingImage ? "Compressing & Uploading..." : "Upload Image"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageKitUpload}
                  disabled={uploadingImage}
                  className="hidden"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  label: "Verified Donations",
                  val: `₹${metrics.verifiedDonationsTotal.toLocaleString("en-IN")}`,
                  sub: `${metrics.donationsCount} verified records`,
                },
                {
                  label: "Volunteer Applications",
                  val: metrics.volunteersCount,
                  sub: "Pending & reviewed applicants",
                },
                {
                  label: "Contact Inquiries",
                  val: metrics.inquiriesCount,
                  sub: "General, CSR & support",
                },
                {
                  label: "Active Campaigns",
                  val: metrics.campaignsCount,
                  sub: `${metrics.articlesCount} published articles`,
                },
                {
                  label: "Upcoming Events",
                  val: metrics.eventsCount,
                  sub: "Published public events",
                },
                {
                  label: "Newsletter Subscribers",
                  val: metrics.subscribersCount,
                  sub: "Active opted-in subscribers",
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className="bg-white rounded-2xl p-6 border border-[#123C32]/12 space-y-2"
                >
                  <div className="text-xs uppercase tracking-wider text-[#66756F]">
                    {card.label}
                  </div>
                  <div className="font-serif text-3xl font-semibold text-[#123C32]">
                    {card.val}
                  </div>
                  <div className="text-[11px] text-[#23856D]">{card.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Homepage Sections Reordering */}
        {activeModule === "homepage_sections" && (
          <div className="bg-white rounded-2xl border border-[#123C32]/12 p-6 space-y-3">
            <p className="text-xs text-[#66756F] mb-4">
              Reorder homepage sections or toggle their visibility.
            </p>
            {sectionsOrder.map((sec, idx) => (
              <div
                key={sec.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F1] border border-[#123C32]/10"
              >
                <span
                  className={`text-sm font-medium ${
                    sec.is_visible ? "text-[#123C32]" : "text-[#66756F] line-through"
                  }`}
                >
                  {sec.title}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => moveSection(idx, -1)}
                    aria-label="Move up"
                    className="p-1.5 rounded-lg hover:bg-white border border-transparent hover:border-[#123C32]/15"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(idx, 1)}
                    aria-label="Move down"
                    className="p-1.5 rounded-lg hover:bg-white border border-transparent hover:border-[#123C32]/15"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSectionVisibility(idx)}
                    aria-label="Toggle visibility"
                    className="p-1.5 rounded-lg hover:bg-white"
                  >
                    {sec.is_visible ? (
                      <Eye className="h-4 w-4 text-[#23856D]" />
                    ) : (
                      <EyeOff className="h-4 w-4 text-[#66756F]" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Generic Table View for Live Supabase Modules */}
        {activeModule !== "overview" &&
          activeModule !== "homepage_sections" && (
            <div className="bg-white rounded-2xl border border-[#123C32]/12 p-6">
              {loadingRows ? (
                <p className="text-sm text-[#66756F]">Loading records...</p>
              ) : rows.length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <p className="font-serif text-xl text-[#123C32]">
                    No Database Records Found Yet
                  </p>
                  <p className="text-xs text-[#66756F] max-w-md mx-auto">
                    Records created via public forms or seeded in Supabase for{" "}
                    <code>{activeModule}</code> will appear here with search,
                    filter, and status actions.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#123C32]/12 text-[#66756F] uppercase">
                        <th className="py-3 px-3">Identifier / Title</th>
                        <th className="py-3 px-3">Details</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows
                        .filter((r) =>
                          JSON.stringify(r)
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase())
                        )
                        .map((row, idx) => {
                          const id = String(row.id || idx);
                          const title = String(
                            row.title ||
                              row.full_name ||
                              row.donor_name ||
                              row.email ||
                              row.organization_name ||
                              row.slug ||
                              id
                          );
                          const detail = String(
                            row.email ||
                              row.category ||
                              row.subject ||
                              row.metric_key ||
                              ""
                          );
                          const status = String(
                            row.status ||
                              (row.is_published ? "published" : "configured")
                          );

                          return (
                            <tr
                              key={id}
                              className="border-b border-[#123C32]/8 hover:bg-[#FAF8F1]"
                            >
                              <td className="py-3 px-3 font-semibold text-[#123C32]">
                                {title}
                              </td>
                              <td className="py-3 px-3 text-[#66756F]">
                                {detail}
                              </td>
                              <td className="py-3 px-3">
                                <span className="px-2.5 py-1 rounded-full bg-[#123C32]/10 text-[#123C32] font-semibold">
                                  {status}
                                </span>
                              </td>
                              <td className="py-3 px-3">
                                {activeModule === "volunteer_applications" && (
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateRecordStatus(
                                          "volunteer_applications",
                                          id,
                                          "approved"
                                        )
                                      }
                                      className="inline-flex items-center gap-1 text-[#23856D] font-semibold"
                                    >
                                      <CheckCircle2 className="h-3.5 w-3.5" />
                                      Approve
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateRecordStatus(
                                          "volunteer_applications",
                                          id,
                                          "rejected"
                                        )
                                      }
                                      className="inline-flex items-center gap-1 text-red-700 font-semibold"
                                    >
                                      <XCircle className="h-3.5 w-3.5" />
                                      Reject
                                    </button>
                                  </div>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
      </main>
    </div>
  );
}
