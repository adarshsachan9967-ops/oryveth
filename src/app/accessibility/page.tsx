import type { Metadata } from "next";
import { getLegalPage } from "@/lib/data";
import { LegalPageView } from "@/components/LegalPageView";

export const metadata: Metadata = { title: "Accessibility Statement" };

export default async function AccessibilityPage() {
  const page = await getLegalPage("accessibility");
  if (!page) return null;
  return <LegalPageView page={page} />;
}
