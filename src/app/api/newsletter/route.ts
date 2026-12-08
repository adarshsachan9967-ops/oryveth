import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getMongoDb } from "@/lib/mongodb";
import { checkRateLimit } from "@/lib/rate-limit";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  consent_accepted: z.literal(true, {
    message: "Please accept subscription consent",
  }),
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`news:${ip}`, 12, 60_000)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid email" },
        { status: 400 }
      );
    }

    const mongoDb = await getMongoDb();
    if (mongoDb) {
      await mongoDb.collection("newsletter_subscribers").updateOne(
        { email: parsed.data.email.toLowerCase() },
        {
          $set: {
            email: parsed.data.email.toLowerCase(),
            consent_accepted: true,
            status: "active",
            updated_at: new Date(),
          },
          $setOnInsert: { created_at: new Date() },
        },
        { upsert: true }
      );
    }

    const supabase = createAdminSupabaseClient();
    if (supabase) {
      const { error } = await supabase
        .from("newsletter_subscribers")
        .upsert(
          {
            email: parsed.data.email.toLowerCase(),
            consent_accepted: true,
            status: "active",
          },
          { onConflict: "email" }
        );
      if (error) {
        return NextResponse.json(
          { error: "Could not save subscription." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
