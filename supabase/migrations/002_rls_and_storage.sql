-- ============================================================================
-- ORYVETH Charitable Trust — Row Level Security & Storage Policies
-- Migration 002: RLS, RBAC Helper Functions & Storage Buckets
-- ============================================================================

-- Helper: Check if current authenticated user has any active admin role
CREATE OR REPLACE FUNCTION public.get_my_admin_role()
RETURNS TEXT AS $$
  SELECT r.name
  FROM public.profiles p
  JOIN public.admin_roles r ON p.role_id = r.id
  WHERE p.id = auth.uid() AND p.is_active = TRUE
  LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT public.get_my_admin_role() IS NOT NULL;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.has_admin_role(allowed_roles TEXT[])
RETURNS BOOLEAN AS $$
  SELECT public.get_my_admin_role() = ANY(allowed_roles);
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Enable RLS on all tables
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.navigation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.initiatives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.volunteer_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trustees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.impact_statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.impact_stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partnership_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.downloadable_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.legal_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_metadata ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (Published Content Only)
CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT USING (TRUE);
CREATE POLICY "Public read navigation_items" ON public.navigation_items FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read hero_banners" ON public.hero_banners FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read homepage_sections" ON public.homepage_sections FOR SELECT USING (TRUE);
CREATE POLICY "Public read initiatives" ON public.initiatives FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read campaigns" ON public.campaigns FOR SELECT USING (status IN ('active', 'completed'));
CREATE POLICY "Public read trustees" ON public.trustees FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read impact_statistics" ON public.impact_statistics FOR SELECT USING (TRUE);
CREATE POLICY "Public read impact_stories" ON public.impact_stories FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read events" ON public.events FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read gallery_categories" ON public.gallery_categories FOR SELECT USING (TRUE);
CREATE POLICY "Public read gallery_images" ON public.gallery_images FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read videos" ON public.videos FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read blog_categories" ON public.blog_categories FOR SELECT USING (TRUE);
CREATE POLICY "Public read blog_posts" ON public.blog_posts FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read testimonials" ON public.testimonials FOR SELECT USING (is_published = TRUE AND is_verified = TRUE);
CREATE POLICY "Public read partners" ON public.partners FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read downloadable_documents" ON public.downloadable_documents FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read legal_pages" ON public.legal_pages FOR SELECT USING (TRUE);
CREATE POLICY "Public read seo_metadata" ON public.seo_metadata FOR SELECT USING (TRUE);

-- Public Insert Policies for Forms (Validated server-side via API routes as well)
CREATE POLICY "Public insert volunteer_applications" ON public.volunteer_applications FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Public insert contact_inquiries" ON public.contact_inquiries FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Public insert partnership_inquiries" ON public.partnership_inquiries FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Public insert newsletter_subscribers" ON public.newsletter_subscribers FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Public insert event_registrations" ON public.event_registrations FOR INSERT WITH CHECK (TRUE);

-- Admin Full Access Policies (RBAC)
CREATE POLICY "Admin read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id OR public.has_admin_role(ARRAY['super_admin']));
CREATE POLICY "Super admin manage profiles" ON public.profiles FOR ALL USING (public.has_admin_role(ARRAY['super_admin']));
CREATE POLICY "Admin read roles" ON public.admin_roles FOR SELECT USING (public.is_admin());

CREATE POLICY "Content & Super Admin manage site_settings" ON public.site_settings FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Content & Super Admin manage navigation" ON public.navigation_items FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Content & Super Admin manage hero_banners" ON public.hero_banners FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Content & Super Admin manage homepage_sections" ON public.homepage_sections FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Content & Super Admin manage initiatives" ON public.initiatives FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Content & Finance manage campaigns" ON public.campaigns FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager', 'finance_manager']));

CREATE POLICY "Finance & Super Admin manage donations" ON public.donations FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'finance_manager']));
CREATE POLICY "Finance & Super Admin manage transactions" ON public.payment_transactions FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'finance_manager']));

CREATE POLICY "Volunteer Coord & Super Admin manage volunteers" ON public.volunteer_applications FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'volunteer_coordinator']));
CREATE POLICY "Admin manage trustees" ON public.trustees FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage impact_statistics" ON public.impact_statistics FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage impact_stories" ON public.impact_stories FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage events" ON public.events FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager', 'volunteer_coordinator']));
CREATE POLICY "Admin manage event_registrations" ON public.event_registrations FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'volunteer_coordinator']));
CREATE POLICY "Admin manage gallery_categories" ON public.gallery_categories FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage gallery_images" ON public.gallery_images FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage videos" ON public.videos FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage blog_categories" ON public.blog_categories FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage blog_posts" ON public.blog_posts FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage testimonials" ON public.testimonials FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage partners" ON public.partners FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage partnership_inquiries" ON public.partnership_inquiries FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage contact_inquiries" ON public.contact_inquiries FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager', 'volunteer_coordinator']));
CREATE POLICY "Admin manage newsletter" ON public.newsletter_subscribers FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage documents" ON public.downloadable_documents FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'finance_manager', 'content_manager']));
CREATE POLICY "Admin manage legal_pages" ON public.legal_pages FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Admin manage seo_metadata" ON public.seo_metadata FOR ALL USING (public.has_admin_role(ARRAY['super_admin', 'content_manager']));
CREATE POLICY "Super Admin read audit_logs" ON public.audit_logs FOR SELECT USING (public.has_admin_role(ARRAY['super_admin']));
CREATE POLICY "System insert audit_logs" ON public.audit_logs FOR INSERT WITH CHECK (public.is_admin());

-- Storage Buckets (media, documents)
INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', TRUE) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('documents', 'documents', TRUE) ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read media" ON storage.objects FOR SELECT USING (bucket_id IN ('media', 'documents'));
CREATE POLICY "Admin upload media" ON storage.objects FOR INSERT WITH CHECK (bucket_id IN ('media', 'documents') AND public.is_admin());
CREATE POLICY "Admin delete media" ON storage.objects FOR DELETE USING (bucket_id IN ('media', 'documents') AND public.is_admin());
