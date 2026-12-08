import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getMongoDb } from "@/lib/mongodb";
import { checkRateLimit } from "@/lib/rate-limit";

const volunteerSchema = z.object({
  full_name: z.string().min(2, "Full name is required").max(120),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(7, "Valid phone number is required").max(20),
  city: z.string().min(2, "City is required").max(80),
  state: z.string().min(2, "State is required").max(80),
  occupation: z.string().max(120).optional().default(""),
  education: z.string().max(120).optional().default(""),
  skills: z.string().max(300).optional().default(""),
  preferred_initiative: z.string().max(120).optional().default(""),
  availability: z.string().max(120).optional().default(""),
  previous_experience: z.string().max(1000).optional().default(""),
  motivation: z.string().min(5, "Please share your motivation").max(2000),
  consent_accepted: z.literal(true, {
    message: "Consent is required",
  }),
  website_hp: z.string().max(0).optional(),
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`vol:${ip}`, 10, 60_000)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    if (body.website_hp) {
      return NextResponse.json({ ok: true, reference_number: "ORY-VOL-0000" });
    }

    const parsed = volunteerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const ref = `ORY-VOL-${Math.floor(100000 + Math.random() * 900000)}`;
    const { website_hp: _hp, ...payload } = parsed.data;
    void _hp;

    const mongoDb = await getMongoDb();
    if (mongoDb) {
      await mongoDb.collection("volunteer_applications").insertOne({
        reference_number: ref,
        ...payload,
        status: "pending",
        created_at: new Date(),
      });
    }

    const supabase = createAdminSupabaseClient();

    if (supabase) {
      const { error } = await supabase.from("volunteer_applications").insert({
        reference_number: ref,
        ...payload,
        status: "pending",
      });
      if (error) {
        return NextResponse.json(
          { error: "Failed to save application." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ ok: true, reference_number: ref });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
