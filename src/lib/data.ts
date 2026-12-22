import { createServerSupabaseClient } from "@/lib/supabase/server";
import { starterBlogPosts } from "@/lib/blog-data";
import { defaultLegalPages } from "@/lib/legal-data";
import type {
  SiteSettings,
  HeroBanner,
  Initiative,
  Campaign,
  ImpactStat,
  ImpactStory,
  TrustEvent,
  GalleryImage,
  VideoItem,
  BlogPost,
  Testimonial,
  OperatingLocation,
  DownloadableDocument,
  LegalPageData,
} from "@/types";

export const defaultSiteSettings: SiteSettings = {
  id: "global",
  organization_name: "ORYVETH",
  primary_tagline: "Together, We Create a Better Tomorrow.",
  secondary_tagline:
    "Empowering Lives. Inspiring Hope. Transforming Communities.",
  logo_url: null,
  logo_dark_url: null,
  contact_email: "Oryvethfoundation@gmail.com",
  contact_phone: "+91 8859262557",
  whatsapp_number: "+91 8859262557",
  whatsapp_enabled: true,
  office_address:
    "G112, 1st Floor, Commercial Complex, Park Town, Shahpur Bamheta, Ghaziabad - 201002, Uttar Pradesh",
  working_hours: "Monday – Saturday, 9:30 AM – 6:00 PM",
  google_maps_embed_url: null,
  founder_name: null, // Configurable in Admin Panel (not invented)
  founder_designation: "Founder & Managing Trustee",
  founder_photo_url: null,
  founder_message:
    "ORYVETH represents a belief that compassion must extend beyond words and become meaningful action. Our purpose is to bring people together to create opportunities, restore hope and contribute towards a more inclusive society.",
  founder_signature_url: null,
  announcement_enabled: true,
  announcement_text:
    "Welcome to ORYVETH — Together, We Create a Better Tomorrow. Volunteer registrations are now open.",
  announcement_link: "/volunteer",
  maintenance_mode: false,
  payment_mode: "test",
  social_links: {},
  analytics_id: null,
};

export const defaultHeroBanners: HeroBanner[] = [
  {
    id: "banner-1",
    slug: "humanity-and-hope",
    badge: "Humanity & Hope",
    heading: "Together, We Can Change the World.",
    heading_hi: "साथ मिलकर, हम दुनिया बदल सकते हैं।",
    description:
      "At ORYVETH, we believe every life deserves dignity, opportunity and hope. Together, we can build a more compassionate and inclusive tomorrow.",
    description_hi:
      "ORYVETH में हमारा मानना है कि हर जीवन सम्मान, अवसर और आशा का हकदार है।",
    primary_cta_label: "Explore Our Mission",
    primary_cta_href: "/vision-mission",
    secondary_cta_label: "Make a Difference",
    secondary_cta_href: "/donate",
    image_url:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1920&q=85",
    image_alt: "Volunteers collaborating to support underserved communities",
    sort_order: 1,
  },
  {
    id: "banner-2",
    slug: "education",
    badge: "Education & Child Development",
    heading: "Every Child Deserves a Brighter Future.",
    heading_hi: "हर बच्चे को एक उज्ज्वल भविष्य का अधिकार है।",
    description:
      "Empowering young minds through access to education, learning opportunities and meaningful support.",
    description_hi:
      "शिक्षा, सीखने के अवसरों और सार्थक सहयोग के माध्यम से युवा मस्तिष्कों को सशक्त बनाना।",
    primary_cta_label: "Explore Education Initiatives",
    primary_cta_href: "/initiatives/education",
    secondary_cta_label: "Support a Child",
    secondary_cta_href: "/donate?cause=a-classroom-for-every-child",
    image_url:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1920&q=85",
    image_alt: "Children learning together in a bright rural classroom",
    sort_order: 2,
  },
  {
    id: "banner-3",
    slug: "healthcare",
    badge: "Healthcare & Wellness",
    heading: "Bringing Care Where It Matters Most.",
    heading_hi: "जहाँ सबसे अधिक आवश्यकता है, वहाँ स्वास्थ्य सेवा पहुँचाना।",
    description:
      "Working towards accessible healthcare, preventive awareness and healthier communities.",
    description_hi:
      "सुलभ स्वास्थ्य सेवा, निवारक जागरूकता और स्वस्थ समुदायों की दिशा में कार्यरत।",
    primary_cta_label: "Our Healthcare Mission",
    primary_cta_href: "/initiatives/healthcare",
    secondary_cta_label: "Get Involved",
    secondary_cta_href: "/volunteer",
    image_url:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=85",
    image_alt: "Medical professionals supporting rural community wellness",
    sort_order: 3,
  },
  {
    id: "banner-4",
    slug: "women-empowerment",
    badge: "Women Empowerment",
    heading: "Empowered Women. Stronger Communities.",
    heading_hi: "सशक्त महिलाएं, मजबूत समुदाय।",
    description:
      "Creating opportunities for women to learn, grow, lead and build independent futures.",
    description_hi:
      "महिलाओं के लिए सीखने, आगे बढ़ने और आत्मनिर्भर भविष्य बनाने के अवसर।",
    primary_cta_label: "Discover Our Initiatives",
    primary_cta_href: "/initiatives/women-empowerment",
    secondary_cta_label: "Support the Mission",
    secondary_cta_href: "/donate?cause=empower-her-future",
    image_url:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1920&q=85",
    image_alt: "Women participating in skill development and leadership activities",
    sort_order: 4,
  },
  {
    id: "banner-5",
    slug: "environment",
    badge: "Environmental Sustainability",
    heading: "A Greener Earth. A Better Tomorrow.",
    heading_hi: "हरा-भरा पर्यावरण, बेहतर कल।",
    description:
      "Protecting nature today to create a sustainable future for generations to come.",
    description_hi:
      "आने वाली पीढ़ियों के लिए एक सतत भविष्य बनाने हेतु आज प्रकृति की रक्षा।",
    primary_cta_label: "Explore Green Initiatives",
    primary_cta_href: "/initiatives/environment",
    secondary_cta_label: "Join Our Movement",
    secondary_cta_href: "/volunteer",
    image_url:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1920&q=85",
    image_alt: "Community volunteers planting saplings for a greener tomorrow",
    sort_order: 5,
  },
];

export const defaultInitiatives: Initiative[] = [
  {
    id: "init-1",
    slug: "education",
    title: "Education & Child Development",
    title_hi: "शिक्षा एवं बाल विकास",
    short_description:
      "Nurturing young learners through access to foundational education, school supplies, digital literacy, and compassionate mentorship.",
    full_description:
      "Education is the cornerstone of dignity and opportunity. Our Education & Child Development initiative focuses on bridging learning gaps for children in underserved communities through structured learning circles, essential school kits, digital readiness, and holistic mentorship that engages families and local educators.",
    icon_name: "BookOpen",
    hero_image_url:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    hero_image_alt: "Young students studying with books in a classroom",
    gallery_urls: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80",
    ],
    key_focus_areas: [
      "Access to foundational learning centers",
      "School supplies, books, and learning kits",
      "Digital literacy and safe technology exposure",
      "Scholarship pathways and academic mentorship",
      "Holistic child development and creative arts",
    ],
    sort_order: 1,
  },
  {
    id: "init-2",
    slug: "healthcare",
    title: "Healthcare & Wellness",
    title_hi: "स्वास्थ्य एवं कल्याण",
    short_description:
      "Advancing preventive health awareness, community screening camps, hygiene education, and dignified care access.",
    full_description:
      "Good health allows families to live with stability and hope. Through partnerships with medical professionals and community health volunteers, ORYVETH promotes preventive healthcare awareness, regular wellness screenings, maternal and child nutrition guidance, and clean sanitation practices.",
    icon_name: "HeartPulse",
    hero_image_url:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
    hero_image_alt: "Healthcare specialist offering compassionate wellness consultation",
    gallery_urls: [
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
    ],
    key_focus_areas: [
      "Preventive healthcare awareness workshops",
      "Community medical and vision screening camps",
      "Nutrition and maternal wellness guidance",
      "Hygiene, menstrual health, and sanitation drives",
      "Referral support for vulnerable individuals",
    ],
    sort_order: 2,
  },
  {
    id: "init-3",
    slug: "women-empowerment",
    title: "Women Empowerment",
    title_hi: "महिला सशक्तिकरण",
    short_description:
      "Equipping women with practical vocational skills, financial literacy, and leadership networks for independent futures.",
    full_description:
      "When women have access to skills, financial knowledge, and supportive community networks, entire households thrive. ORYVETH's Women Empowerment program nurtures self-reliance through market-relevant vocational training, entrepreneurship mentoring, and financial literacy circles.",
    icon_name: "Sparkles",
    hero_image_url:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80",
    hero_image_alt: "Women engaged in skill development and community leadership",
    gallery_urls: [],
    key_focus_areas: [
      "Vocational and artisan skill training",
      "Financial literacy and household budgeting",
      "Micro-entrepreneurship & self-help groups",
      "Digital & legal awareness workshops",
      "Leadership & personal development",
    ],
    sort_order: 3,
  },
  {
    id: "init-4",
    slug: "food-relief",
    title: "Food & Hunger Relief",
    title_hi: "खाद्य एवं भूख उन्मूलन",
    short_description:
      "Delivering nutritious community meals and essential ration support with warmth, respect, and zero waste.",
    full_description:
      "No individual should face the uncertainty of an empty plate. Our Food & Hunger Relief initiative coordinates dignified community meal programs, emergency dry-ration kits for vulnerable families, and nutrition awareness to combat hunger sustainably.",
    icon_name: "Utensils",
    hero_image_url:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    hero_image_alt: "Community volunteers sharing warm meals with dignity",
    gallery_urls: [],
    key_focus_areas: [
      "Nutritious community meal drives",
      "Essential dry-ration support for vulnerable families",
      "School-age nutrition awareness",
      "Zero-waste food recovery partnerships",
    ],
    sort_order: 4,
  },
  {
    id: "init-5",
    slug: "environment",
    title: "Environmental Sustainability",
    title_hi: "पर्यावरण संरक्षण",
    short_description:
      "Restoring green cover, promoting water conservation, waste segregation, and eco-literacy in neighborhoods.",
    full_description:
      "Protecting our planet is a shared responsibility toward future generations. ORYVETH mobilizes local volunteers, schools, and civic groups for native tree plantation, neighborhood cleanliness drives, water conservation awareness, and sustainable waste practices.",
    icon_name: "Sprout",
    hero_image_url:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    hero_image_alt: "Hands planting a young green sapling in soil",
    gallery_urls: [],
    key_focus_areas: [
      "Native tree plantation and sapling care",
      "Community cleanliness & plastic-reduction drives",
      "Household waste segregation & composting",
      "Water conservation & rainwater awareness",
      "Youth environmental education",
    ],
    sort_order: 5,
  },
  {
    id: "init-6",
    slug: "rural-development",
    title: "Rural & Community Development",
    title_hi: "ग्रामीण एवं सामुदायिक विकास",
    short_description:
      "Partnering with local communities to strengthen shared infrastructure, livelihood resilience, and civic access.",
    full_description:
      "Lasting development must be shaped by the communities it serves. Our Rural & Community Development work focuses on participatory needs assessments, clean community spaces, youth skill readiness, and connecting residents with essential public welfare resources.",
    icon_name: "Home",
    hero_image_url:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=80",
    hero_image_alt: "Community members collaborating in a rural development circle",
    gallery_urls: [],
    key_focus_areas: [
      "Participatory community needs mapping",
      "Clean drinking water & shared space upkeep",
      "Youth livelihood & digital readiness",
      "Civic & welfare documentation awareness",
    ],
    sort_order: 6,
  },
  {
    id: "init-7",
    slug: "elderly-care",
    title: "Elderly Care & Social Support",
    title_hi: "वरिष्ठ नागरिक देखभाल",
    short_description:
      "Honoring senior citizens with companionship, wellness check-ins, mobility support, and community inclusion.",
    full_description:
      "Our elders carry the wisdom and heritage of our communities, yet many experience isolation or unattended health needs. ORYVETH's Elderly Care & Social Support initiative fosters intergenerational connection, routine wellness check-ins, and dignified assistance.",
    icon_name: "HandHeart",
    hero_image_url:
      "https://images.unsplash.com/photo-1516307365426-bea591f05011?auto=format&fit=crop&w=1200&q=80",
    hero_image_alt: "Compassionate care and warm companionship with senior citizens",
    gallery_urls: [],
    key_focus_areas: [
      "Intergenerational companionship visits",
      "Preventive health & mobility check-ins",
      "Essential care & nutrition kits",
      "Community inclusion & respect programs",
    ],
    sort_order: 7,
  },
];

export const defaultCampaigns: Campaign[] = [
  {
    id: "camp-1",
    slug: "a-classroom-for-every-child",
    title: "A Classroom for Every Child",
    short_description:
      "Supporting community learning spaces with books, stationery kits, seating, and foundational mentorship.",
    full_description:
      "Sample campaign blueprint (configurable via Admin Panel). Designed to equip neighborhood learning centers with essential school supplies, reading corners, and volunteer-led mentorship.",
    initiative_slug: "education",
    image_url:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80",
    image_alt: "Children studying in a supportive classroom environment",
    target_amount: 0,
    raised_amount: 0,
    currency: "INR",
    is_featured: true,
    is_demo: true,
    status: "draft",
  },
  {
    id: "camp-2",
    slug: "healthcare-beyond-boundaries",
    title: "Healthcare Beyond Boundaries",
    short_description:
      "Organizing preventive health awareness sessions, basic screening camps, and hygiene kits for underserved families.",
    full_description:
      "Sample campaign blueprint (configurable via Admin Panel). Focused on bringing qualified health professionals and preventive wellness education closer to rural and peri-urban neighborhoods.",
    initiative_slug: "healthcare",
    image_url:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
    image_alt: "Medical volunteer conducting a community wellness check",
    target_amount: 0,
    raised_amount: 0,
    currency: "INR",
    is_featured: true,
    is_demo: true,
    status: "draft",
  },
  {
    id: "camp-3",
    slug: "meals-of-hope",
    title: "Meals of Hope",
    short_description:
      "Providing wholesome, freshly prepared meals and dry-ration assistance to vulnerable households.",
    full_description:
      "Sample campaign blueprint (configurable via Admin Panel). Dedicated to addressing immediate food insecurity with dignity, hygiene, and community volunteer participation.",
    initiative_slug: "food-relief",
    image_url:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80",
    image_alt: "Volunteers preparing and distributing nutritious community meals",
    target_amount: 0,
    raised_amount: 0,
    currency: "INR",
    is_featured: true,
    is_demo: true,
    status: "draft",
  },
  {
    id: "camp-4",
    slug: "empower-her-future",
    title: "Empower Her Future",
    short_description:
      "Vocational training, financial literacy, and micro-enterprise starter support for women.",
    full_description:
      "Sample campaign blueprint (configurable via Admin Panel). Enabling women to acquire market-ready skills, manage household savings, and build sustainable livelihoods.",
    initiative_slug: "women-empowerment",
    image_url:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=80",
    image_alt: "Women collaborating during a vocational skill workshop",
    target_amount: 0,
    raised_amount: 0,
    currency: "INR",
    is_featured: true,
    is_demo: true,
    status: "draft",
  },
  {
    id: "camp-5",
    slug: "green-earth-initiative",
    title: "Green Earth Initiative",
    short_description:
      "Community-led native tree plantation, sapling care, and environmental stewardship drives.",
    full_description:
      "Sample campaign blueprint (configurable via Admin Panel). Partnering with local schools and residents to plant native trees and nurture greener, cleaner neighborhoods.",
    initiative_slug: "environment",
    image_url:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80",
    image_alt: "Volunteers planting young trees in community green zones",
    target_amount: 0,
    raised_amount: 0,
    currency: "INR",
    is_featured: true,
    is_demo: true,
    status: "draft",
  },
  {
    id: "camp-6",
    slug: "dignity-for-every-elder",
    title: "Dignity for Every Elder",
    short_description:
      "Companionship visits, essential wellness check-ins, and seasonal care kits for senior citizens.",
    full_description:
      "Sample campaign blueprint (configurable via Admin Panel). Ensuring senior citizens in our communities experience warmth, regular care, and social connection.",
    initiative_slug: "elderly-care",
    image_url:
      "https://images.unsplash.com/photo-1516307365426-bea591f05011?auto=format&fit=crop&w=1000&q=80",
    image_alt: "Warm intergenerational care with an elderly community member",
    target_amount: 0,
    raised_amount: 0,
    currency: "INR",
    is_featured: true,
    is_demo: true,
    status: "draft",
  },
];

export const defaultImpactStats: ImpactStat[] = [
  {
    id: "stat-1",
    metric_key: "lives_impacted",
    label: "Lives Impacted",
    value: null,
    suffix: "+",
    display_placeholder: "Our journey is growing",
    is_verified: false,
    sort_order: 1,
  },
  {
    id: "stat-2",
    metric_key: "children_supported",
    label: "Children Supported",
    value: null,
    suffix: "+",
    display_placeholder: "Our journey is growing",
    is_verified: false,
    sort_order: 2,
  },
  {
    id: "stat-3",
    metric_key: "active_volunteers",
    label: "Active Volunteers",
    value: null,
    suffix: "+",
    display_placeholder: "Our journey is growing",
    is_verified: false,
    sort_order: 3,
  },
  {
    id: "stat-4",
    metric_key: "community_initiatives",
    label: "Community Initiatives",
    value: 7,
    suffix: "",
    display_placeholder: "7 Core Pillars",
    is_verified: true,
    sort_order: 4,
  },
  {
    id: "stat-5",
    metric_key: "trees_planted",
    label: "Trees Planted",
    value: null,
    suffix: "+",
    display_placeholder: "Our journey is growing",
    is_verified: false,
    sort_order: 5,
  },
  {
    id: "stat-6",
    metric_key: "healthcare_beneficiaries",
    label: "Healthcare Beneficiaries",
    value: null,
    suffix: "+",
    display_placeholder: "Our journey is growing",
    is_verified: false,
    sort_order: 6,
  },
];

export const defaultImpactStories: ImpactStory[] = [
  {
    id: "story-1",
    slug: "illustrative-story-learning-circle",
    title: "A Quiet Corner for Curiosity",
    beneficiary_label: "Sample Story (Illustrative)",
    category: "Education & Child Development",
    summary:
      "How community-led after-school reading circles help first-generation learners build confidence in literacy and numeracy.",
    full_story:
      "Note: This is a clearly labeled sample story for development preview. Genuine beneficiary stories will be published here only with verified consent.\n\nAcross many neighborhoods, children eager to learn simply need a calm, well-lit space and a patient mentor. Community reading circles pair local volunteers with young students twice a week, turning hesitation into curiosity and steady classroom participation.",
    image_url:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80",
    image_alt: "Illustrative photograph of students reading together",
    consent_verified: false,
    is_demo: true,
  },
  {
    id: "story-2",
    slug: "illustrative-story-preventive-care",
    title: "Listening First in Community Health",
    beneficiary_label: "Sample Story (Illustrative)",
    category: "Healthcare & Wellness",
    summary:
      "Why approachable neighborhood wellness camps encourage families to seek preventive screenings early.",
    full_story:
      "Note: This is a clearly labeled sample story for development preview. Genuine beneficiary stories will be published here only with verified consent.\n\nWhen preventive screenings are hosted within walking distance and led by empathetic volunteers, families feel comfortable asking questions about nutrition, blood pressure, and everyday hygiene.",
    image_url:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=80",
    image_alt: "Illustrative photograph of a community health consultation",
    consent_verified: false,
    is_demo: true,
  },
  {
    id: "story-3",
    slug: "illustrative-story-women-skills",
    title: "Skills That Build Shared Confidence",
    beneficiary_label: "Sample Story (Illustrative)",
    category: "Women Empowerment",
    summary:
      "Exploring how peer learning groups and financial literacy workshops foster independent household decision-making.",
    full_story:
      "Note: This is a clearly labeled sample story for development preview. Genuine beneficiary stories will be published here only with verified consent.\n\nWhen women gather to learn practical craft, tailoring, or bookkeeping skills together, they build more than income potential—they build a supportive network of mutual encouragement.",
    image_url:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=80",
    image_alt: "Illustrative photograph of women in a workshop",
    consent_verified: false,
    is_demo: true,
  },
];

export const defaultEvents: TrustEvent[] = []; // Empty by default — shows meaningful empty state until real events are published in Admin

export const defaultGalleryImages: GalleryImage[] = [
  {
    id: "gal-1",
    category: "Education",
    category_slug: "education",
    title: "Community Classroom Learning",
    caption: "Illustrative humanitarian photograph — Education & Child Development",
    image_url:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80",
    alt_text: "Children learning in a bright classroom",
    is_illustrative: true,
  },
  {
    id: "gal-2",
    category: "Healthcare",
    category_slug: "healthcare",
    title: "Preventive Care & Consultation",
    caption: "Illustrative humanitarian photograph — Healthcare & Wellness",
    image_url:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
    alt_text: "Healthcare professional supporting community wellness",
    is_illustrative: true,
  },
  {
    id: "gal-3",
    category: "Women Empowerment",
    category_slug: "women-empowerment",
    title: "Skill & Leadership Circle",
    caption: "Illustrative humanitarian photograph — Women Empowerment",
    image_url:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=80",
    alt_text: "Women participating in a skill development session",
    is_illustrative: true,
  },
  {
    id: "gal-4",
    category: "Environment",
    category_slug: "environment",
    title: "Tree Plantation & Stewardship",
    caption: "Illustrative humanitarian photograph — Environmental Sustainability",
    image_url:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80",
    alt_text: "Planting a young green sapling",
    is_illustrative: true,
  },
  {
    id: "gal-5",
    category: "Volunteer Activities",
    category_slug: "volunteer-activities",
    title: "Volunteers in Action",
    caption: "Illustrative humanitarian photograph — Volunteer Collaboration",
    image_url:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=80",
    alt_text: "Volunteers working together on a community drive",
    is_illustrative: true,
  },
  {
    id: "gal-6",
    category: "Community Welfare",
    category_slug: "community-welfare",
    title: "Shared Meals & Warmth",
    caption: "Illustrative humanitarian photograph — Community Welfare",
    image_url:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80",
    alt_text: "Community members gathered with warmth and smiles",
    is_illustrative: true,
  },
  {
    id: "gal-7",
    category: "Events",
    category_slug: "events",
    title: "Community Gathering & Dialogue",
    caption: "Illustrative humanitarian photograph — Community Events",
    image_url:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1000&q=80",
    alt_text: "Diverse community members collaborating at an event",
    is_illustrative: true,
  },
];

export const defaultVideos: VideoItem[] = [
  {
    id: "vid-1",
    title: "Change Begins With Us — Our Vision for Compassion",
    description:
      "An introduction to ORYVETH's purpose across education, healthcare, women empowerment, and environmental stewardship.",
    category: "Vision & Mission",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster_url:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80",
    duration: "01:45",
  },
];

export const defaultTestimonials: Testimonial[] = []; // Hidden in production until genuine verified testimonials are added via Admin

export const defaultOperatingLocations: OperatingLocation[] = []; // Only displays actual operating locations configured in Admin

export const defaultDocuments: DownloadableDocument[] = [
  {
    id: "doc-1",
    title: "Annual Report",
    category: "annual_report",
    description: "Yearly overview of initiatives, community outreach, and governance milestones.",
    fiscal_year: "Pending Publication",
    file_url: null,
    file_size: null,
    is_published: false,
  },
  {
    id: "doc-2",
    title: "Audited Financial Statements",
    category: "financial_statement",
    description: "Independent financial statements and balance sheets.",
    fiscal_year: "Pending Publication",
    file_url: null,
    file_size: null,
    is_published: false,
  },
  {
    id: "doc-3",
    title: "Trust Registration Documents",
    category: "registration",
    description: "Official Trust Deed and statutory registration records.",
    fiscal_year: "Pending Upload",
    file_url: null,
    file_size: null,
    is_published: false,
  },
  {
    id: "doc-4",
    title: "Donation Utilization Reports",
    category: "utilization_report",
    description: "Program-wise allocation and utilization summaries.",
    fiscal_year: "Pending Publication",
    file_url: null,
    file_size: null,
    is_published: false,
  },
  {
    id: "doc-5",
    title: "Tax Exemption Certificates (if applicable)",
    category: "tax_certificate",
    description: "Applicable statutory tax exemption certificates once granted and verified.",
    fiscal_year: "Pending Verification",
    file_url: null,
    file_size: null,
    is_published: false,
  },
  {
    id: "doc-6",
    title: "Governance & Safeguarding Policies",
    category: "governance_policy",
    description: "Board governance charter, conflict-of-interest, and safeguarding guidelines.",
    fiscal_year: "Draft Review",
    file_url: null,
    file_size: null,
    is_published: false,
  },
];

// Server-side data fetchers with Supabase + graceful fallback
export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return defaultSiteSettings;

  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("key", "global")
      .single();
    if (error || !data) return defaultSiteSettings;
    return {
      ...defaultSiteSettings,
      ...Object.fromEntries(
        Object.entries(data).filter(
          ([, v]) => v !== null && v !== undefined && v !== ""
        )
      ),
    } as SiteSettings;
  } catch {
    return defaultSiteSettings;
  }
}

export async function getHeroBanners(): Promise<HeroBanner[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return defaultHeroBanners;

  try {
    const { data, error } = await supabase
      .from("hero_banners")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return defaultHeroBanners;
    return data as HeroBanner[];
  } catch {
    return defaultHeroBanners;
  }
}

export async function getInitiatives(): Promise<Initiative[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return defaultInitiatives;

  try {
    const { data, error } = await supabase
      .from("initiatives")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return defaultInitiatives;
    return data as Initiative[];
  } catch {
    return defaultInitiatives;
  }
}

export async function getCampaigns(): Promise<Campaign[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return defaultCampaigns;

  try {
    const { data, error } = await supabase
      .from("campaigns")
      .select("*")
      .in("status", ["active", "completed"])
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return defaultCampaigns;
    return data as Campaign[];
  } catch {
    return defaultCampaigns;
  }
}

export async function getImpactStats(): Promise<ImpactStat[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return defaultImpactStats;

  try {
    const { data, error } = await supabase
      .from("impact_statistics")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return defaultImpactStats;
    return data as ImpactStat[];
  } catch {
    return defaultImpactStats;
  }
}

export async function getImpactStories(): Promise<ImpactStory[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return defaultImpactStories;

  try {
    const { data, error } = await supabase
      .from("impact_stories")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return defaultImpactStories;
    return data as ImpactStory[];
  } catch {
    return defaultImpactStories;
  }
}

export async function getEvents(): Promise<TrustEvent[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return defaultEvents;

  try {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("is_published", true)
      .order("event_date", { ascending: true });
    if (error || !data) return defaultEvents;
    return data as TrustEvent[];
  } catch {
    return defaultEvents;
  }
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return defaultGalleryImages;

  try {
    const { data, error } = await supabase
      .from("gallery_images")
      .select("*, gallery_categories(name, slug)")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return defaultGalleryImages;
    return data.map((row: Record<string, unknown>) => ({
      id: String(row.id),
      category:
        (row.gallery_categories as { name?: string } | null)?.name ||
        "Community Welfare",
      category_slug:
        (row.gallery_categories as { slug?: string } | null)?.slug ||
        "community-welfare",
      title: String(row.title),
      caption: String(row.caption || ""),
      image_url: String(row.image_url),
      alt_text: String(row.alt_text),
      is_illustrative: Boolean(row.is_illustrative),
    }));
  } catch {
    return defaultGalleryImages;
  }
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return starterBlogPosts;

  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*, blog_categories(name, slug)")
      .eq("is_published", true)
      .order("published_at", { ascending: false });
    if (error || !data || data.length === 0) return starterBlogPosts;
    return data.map((row: Record<string, unknown>) => ({
      id: String(row.id),
      slug: String(row.slug),
      title: String(row.title),
      excerpt: String(row.excerpt),
      content: String(row.content),
      category:
        (row.blog_categories as { name?: string } | null)?.name || "Community",
      category_slug:
        (row.blog_categories as { slug?: string } | null)?.slug || "community",
      post_type: (row.post_type as "blog" | "news") || "blog",
      author_name: String(row.author_name || "ORYVETH Editorial Desk"),
      cover_image_url: String(row.cover_image_url),
      cover_image_alt: String(row.cover_image_alt),
      reading_time_minutes: Number(row.reading_time_minutes || 5),
      is_featured: Boolean(row.is_featured),
      published_at: String(row.published_at || row.created_at),
    }));
  } catch {
    return starterBlogPosts;
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return defaultTestimonials;

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .eq("is_published", true)
      .eq("is_verified", true);
    if (error || !data) return defaultTestimonials;
    return data as Testimonial[];
  } catch {
    return defaultTestimonials;
  }
}

export async function getDownloadableDocuments(): Promise<DownloadableDocument[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return defaultDocuments;

  try {
    const { data, error } = await supabase
      .from("downloadable_documents")
      .select("*")
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return defaultDocuments;
    return data as DownloadableDocument[];
  } catch {
    return defaultDocuments;
  }
}

export async function getLegalPage(slug: string): Promise<LegalPageData | null> {
  const fallback = defaultLegalPages[slug] || null;
  const supabase = await createServerSupabaseClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("legal_pages")
      .select("*")
      .eq("slug", slug)
      .single();
    if (error || !data) return fallback;
    return data as LegalPageData;
  } catch {
    return fallback;
  }
}
