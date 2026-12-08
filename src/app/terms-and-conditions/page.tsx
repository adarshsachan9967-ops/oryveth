import type { Metadata } from "next";
import { getLegalPage } from "@/lib/data";
import { LegalPageView } from "@/components/LegalPageView";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default async function TermsPage() {
  const page = await getLegalPage("terms-and-conditions");
  if (!page) return null;
  return <LegalPageView page={page} />;
}
