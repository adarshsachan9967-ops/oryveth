import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/data";
import { SiteProvider } from "@/context/SiteContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgressAndTop } from "@/components/ScrollProgressAndTop";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { SearchModal } from "@/components/SearchModal";
import { CookieConsent } from "@/components/CookieConsent";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.oryveth.co.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ORYVETH | Empowering Lives & Creating a Better Tomorrow",
    template: "%s | ORYVETH Charitable Trust",
  },
  description:
    "Discover ORYVETH, a charitable trust dedicated to education, healthcare, women empowerment, environmental sustainability and meaningful community development.",
  keywords: [
    "ORYVETH",
    "charitable trust",
    "nonprofit organization",
    "education",
    "preventive healthcare",
    "women empowerment",
    "environmental sustainability",
    "volunteer",
    "community development",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "ORYVETH",
    title: "ORYVETH | Empowering Lives & Creating a Better Tomorrow",
    description:
      "Together, We Create a Better Tomorrow. Empowering Lives. Inspiring Hope. Transforming Communities.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ORYVETH | Empowering Lives & Creating a Better Tomorrow",
    description:
      "Discover ORYVETH, a charitable trust dedicated to education, healthcare, women empowerment, environmental sustainability and community welfare.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: settings.organization_name || "ORYVETH",
    description: settings.secondary_tagline,
    url: siteUrl,
    ...(settings.contact_email ? { email: settings.contact_email } : {}),
    ...(settings.contact_phone ? { telephone: settings.contact_phone } : {}),
    ...(settings.office_address ? { address: settings.office_address } : {}),
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF8F1] text-[#172521] selection:bg-[#E9B949]/35 selection:text-[#123C32]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <SiteProvider initialSettings={settings}>
          <ScrollProgressAndTop />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomBar />
          <SearchModal />
          <CookieConsent />
          <WhatsAppButton />
        </SiteProvider>
      </body>
    </html>
  );
}
