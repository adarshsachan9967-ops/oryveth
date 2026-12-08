import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getMongoDb } from "@/lib/mongodb";
import { checkRateLimit } from "@/lib/rate-limit";

const partnershipSchema = z.object({
  organization_name: z.string().min(2).max(160),
  contact_person: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().min(7).max(25),
  partnership_type: z.string().min(2).max(120),
  message: z.string().min(5).max(3000),
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`partner:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = partnershipSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const mongoDb = await getMongoDb();
    if (mongoDb) {
      await mongoDb.collection("partnership_inquiries").insertOne({
        ...parsed.data,
        status: "new",
        created_at: new Date(),
      });
    }

    const supabase = createAdminSupabaseClient();
    if (supabase) {
      const { error } = await supabase
        .from("partnership_inquiries")
        .insert({ ...parsed.data, status: "new" });
      if (error) {
        return NextResponse.json(
          { error: "Failed to submit partnership inquiry." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
