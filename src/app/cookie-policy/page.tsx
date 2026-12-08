import type { Metadata } from "next";
import { getLegalPage } from "@/lib/data";
import { LegalPageView } from "@/components/LegalPageView";

export const metadata: Metadata = { title: "Cookie Policy" };

export default async function CookiePolicyPage() {
  const page = await getLegalPage("cookie-policy");
  if (!page) return null;
  return <LegalPageView page={page} />;
}
