import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getMongoDb } from "@/lib/mongodb";
import { checkRateLimit } from "@/lib/rate-limit";

const contactSchema = z.object({
  full_name: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().max(25).optional().default(""),
  category: z.string().min(2).max(80),
  subject: z.string().min(2).max(200),
  message: z.string().min(5).max(3000),
  consent_accepted: z.literal(true),
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`contact:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const mongoDb = await getMongoDb();
    if (mongoDb) {
      await mongoDb.collection("contact_inquiries").insertOne({
        ...parsed.data,
        status: "new",
        created_at: new Date(),
      });
    }

    const supabase = createAdminSupabaseClient();
    if (supabase) {
      const { error } = await supabase
        .from("contact_inquiries")
        .insert({ ...parsed.data, status: "new" });
      if (error) {
        return NextResponse.json(
          { error: "Failed to save inquiry." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
