-- ============================================================================
-- ORYVETH Charitable Trust — Seed Data
-- Migration 003: Roles, Settings, Initiatives, Banners & Legal Drafts
-- ============================================================================

-- Admin Roles
INSERT INTO public.admin_roles (name, display_name, description, permissions) VALUES
  ('super_admin', 'Super Admin', 'Full access to all modules, settings, users, and audit logs', '{"all": true}'::jsonb),
  ('content_manager', 'Content Manager', 'Manage pages, initiatives, blog posts, gallery, videos, and SEO', '{"content": true, "media": true, "seo": true}'::jsonb),
  ('finance_manager', 'Finance Manager', 'Manage donations, payment transactions, campaigns, and financial reports', '{"donations": true, "campaigns": true, "reports": true}'::jsonb),
  ('volunteer_coordinator', 'Volunteer Coordinator', 'Manage volunteer applications, events, and community inquiries', '{"volunteers": true, "events": true, "inquiries": true}'::jsonb)
ON CONFLICT (name) DO NOTHING;

-- Global Site Settings (Configurable from Admin Panel — no fabricated contact info)
INSERT INTO public.site_settings (
  key,
  organization_name,
  primary_tagline,
  secondary_tagline,
  contact_email,
  contact_phone,
  office_address,
  working_hours,
  founder_name,
  founder_designation,
  founder_message,
  payment_mode,
  social_links
) VALUES (
  'global',
  'ORYVETH',
  'Together, We Create a Better Tomorrow.',
  'Empowering Lives. Inspiring Hope. Transforming Communities.',
  'Oryvethfoundation@gmail.com',
  '+91 8859262557',
  'G112, 1st Floor, Commercial Complex, Park Town, Shahpur Bamheta, Ghaziabad - 201002, Uttar Pradesh',
  'Monday – Saturday, 9:30 AM – 6:00 PM',
  NULL,
  'Founder & Managing Trustee',
  'ORYVETH represents a belief that compassion must extend beyond words and become meaningful action. Our purpose is to bring people together to create opportunities, restore hope and contribute towards a more inclusive society.',
  'test',
  '{"facebook": "", "instagram": "", "linkedin": "", "youtube": "", "x": ""}'::jsonb
) ON CONFLICT (key) DO NOTHING;

-- Impact Statistics (No fabricated numbers — displays "Our journey is growing" until verified)
INSERT INTO public.impact_statistics (metric_key, label, value, suffix, display_placeholder, is_verified, sort_order) VALUES
  ('lives_impacted', 'Lives Impacted', NULL, '+', 'Our journey is growing', FALSE, 1),
  ('children_supported', 'Children Supported', NULL, '+', 'Our journey is growing', FALSE, 2),
  ('active_volunteers', 'Active Volunteers', NULL, '+', 'Our journey is growing', FALSE, 3),
  ('community_initiatives', 'Community Initiatives', NULL, '', 'Our journey is growing', FALSE, 4),
  ('trees_planted', 'Trees Planted', NULL, '+', 'Our journey is growing', FALSE, 5),
  ('healthcare_beneficiaries', 'Healthcare Beneficiaries', NULL, '+', 'Our journey is growing', FALSE, 6)
ON CONFLICT (metric_key) DO NOTHING;

-- Gallery Categories
INSERT INTO public.gallery_categories (slug, name, sort_order) VALUES
  ('education', 'Education', 1),
  ('healthcare', 'Healthcare', 2),
  ('community-welfare', 'Community Welfare', 3),
  ('environment', 'Environment', 4),
  ('women-empowerment', 'Women Empowerment', 5),
  ('volunteer-activities', 'Volunteer Activities', 6),
  ('events', 'Events', 7)
ON CONFLICT (slug) DO NOTHING;

-- Blog Categories
INSERT INTO public.blog_categories (slug, name) VALUES
  ('education', 'Education & Literacy'),
  ('healthcare', 'Preventive Healthcare'),
  ('volunteering', 'Volunteering & Community'),
  ('women-empowerment', 'Women Empowerment'),
  ('environment', 'Environmental Conservation'),
  ('compassion', 'Social Transformation')
ON CONFLICT (slug) DO NOTHING;
