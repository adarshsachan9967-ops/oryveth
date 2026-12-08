import type { Metadata } from "next";
import { getLegalPage } from "@/lib/data";
import { LegalPageView } from "@/components/LegalPageView";

export const metadata: Metadata = { title: "Donation Refund Policy" };

export default async function RefundPolicyPage() {
  const page = await getLegalPage("donation-refund-policy");
  if (!page) return null;
  return <LegalPageView page={page} />;
}
