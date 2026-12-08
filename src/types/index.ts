export type Language = "en" | "hi";

export interface SiteSettings {
  id: string;
  organization_name: string;
  primary_tagline: string;
  secondary_tagline: string;
  logo_url: string | null;
  logo_dark_url: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  whatsapp_number: string | null;
  whatsapp_enabled: boolean;
  office_address: string | null;
  working_hours: string | null;
  google_maps_embed_url: string | null;
  founder_name: string | null;
  founder_designation: string;
  founder_photo_url: string | null;
  founder_message: string;
  founder_signature_url: string | null;
  announcement_enabled: boolean;
  announcement_text: string | null;
  announcement_link: string | null;
  maintenance_mode: boolean;
  payment_mode: "test" | "live" | "disabled";
  social_links: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
    x?: string;
  };
  analytics_id: string | null;
}

export interface HeroBanner {
  id: string;
  slug: string;
  badge: string;
  heading: string;
  heading_hi: string;
  description: string;
  description_hi: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  image_url: string;
  image_alt: string;
  sort_order: number;
}

export interface Initiative {
  id: string;
  slug: string;
  title: string;
  title_hi: string;
  short_description: string;
  full_description: string;
  icon_name: string;
  hero_image_url: string;
  hero_image_alt: string;
  gallery_urls: string[];
  key_focus_areas: string[];
  sort_order: number;
}

export interface Campaign {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  full_description: string;
  initiative_slug?: string;
  image_url: string;
  image_alt: string;
  target_amount: number;
  raised_amount: number;
  currency: string;
  is_featured: boolean;
  is_demo: boolean;
  status: "draft" | "active" | "completed" | "paused";
}

export interface ImpactStat {
  id: string;
  metric_key: string;
  label: string;
  value: number | null;
  suffix: string;
  display_placeholder: string;
  is_verified: boolean;
  sort_order: number;
}

export interface ImpactStory {
  id: string;
  slug: string;
  title: string;
  beneficiary_label: string;
  category: string;
  summary: string;
  full_story: string;
  image_url: string;
  image_alt: string;
  consent_verified: boolean;
  is_demo: boolean;
}

export interface TrustEvent {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  event_date: string;
  location: string;
  city: string;
  state: string;
  image_url: string;
  is_published: boolean;
}

export interface GalleryImage {
  id: string;
  category: string;
  category_slug: string;
  title: string;
  caption: string;
  image_url: string;
  alt_text: string;
  is_illustrative: boolean;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  category: string;
  video_url: string;
  poster_url: string;
  duration: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  category_slug: string;
  post_type: "blog" | "news";
  author_name: string;
  cover_image_url: string;
  cover_image_alt: string;
  reading_time_minutes: number;
  is_featured: boolean;
  published_at: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  designation: string;
  role_type: "volunteer" | "donor" | "community" | "partner";
  quote: string;
  photo_url: string | null;
  is_verified: boolean;
  is_published: boolean;
}

export interface OperatingLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  initiatives: string[];
  description: string;
  xPercent: number;
  yPercent: number;
  is_verified: boolean;
}

export interface DownloadableDocument {
  id: string;
  title: string;
  category: string;
  description: string;
  fiscal_year: string;
  file_url: string | null;
  file_size: string | null;
  is_published: boolean;
}

export interface LegalPageData {
  slug: string;
  title: string;
  content: string;
  is_draft_notice_visible: boolean;
  last_reviewed_at: string | null;
}
