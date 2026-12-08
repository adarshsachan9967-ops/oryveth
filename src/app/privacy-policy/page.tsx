import type { Metadata } from "next";
import { getLegalPage } from "@/lib/data";
import { LegalPageView } from "@/components/LegalPageView";

export const metadata: Metadata = { title: "Privacy Policy" };

export default async function PrivacyPolicyPage() {
  const page = await getLegalPage("privacy-policy");
  if (!page) return null;
  return <LegalPageView page={page} />;
}
