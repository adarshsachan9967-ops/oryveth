import type { Metadata } from "next";
import { getLegalPage } from "@/lib/data";
import { LegalPageView } from "@/components/LegalPageView";

export const metadata: Metadata = { title: "Disclaimer" };

export default async function DisclaimerPage() {
  const page = await getLegalPage("disclaimer");
  if (!page) return null;
  return <LegalPageView page={page} />;
}
