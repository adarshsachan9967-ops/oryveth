import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getMongoDb } from "@/lib/mongodb";
import { checkRateLimit } from "@/lib/rate-limit";

const orderSchema = z.object({
  frequency: z.enum(["one_time", "monthly"]),
  cause_slug: z.string().max(120).optional(),
  amount: z.number().min(100).max(10000000),
  donor_name: z.string().min(2).max(120),
  donor_email: z.string().email(),
  donor_phone: z.string().min(7).max(20),
  donor_address: z.string().max(300).optional().default(""),
  is_anonymous: z.boolean().optional().default(false),
  consent_accepted: z.literal(true),
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`donate:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid donation data" },
        { status: 400 }
      );
    }

    const { amount, donor_name, donor_email, donor_phone, donor_address, frequency, is_anonymous } =
      parsed.data;
    const amountPaise = Math.round(amount * 100);
    const paymentMode =
      process.env.NEXT_PUBLIC_PAYMENT_MODE === "live" ? "live" : "test";

    const rzpKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const rzpSecret = process.env.RAZORPAY_KEY_SECRET;
    const hasValidRzp =
      Boolean(rzpKey && rzpSecret) &&
      !rzpKey!.includes("your_key") &&
      !rzpSecret!.includes("your_razorpay");

    let orderId = `order_test_${Date.now()}`;
    let simulated = true;

    if (hasValidRzp) {
      const auth = Buffer.from(`${rzpKey}:${rzpSecret}`).toString("base64");
      const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: "INR",
          receipt: `ory_${Date.now()}`,
          notes: {
            frequency,
            mode: paymentMode,
          },
        }),
      });
      if (rzpRes.ok) {
        const rzpData = await rzpRes.json();
        orderId = rzpData.id;
        simulated = false;
      }
    }

    let donationId = `don_${Date.now()}`;
    const mongoDb = await getMongoDb();
    if (mongoDb) {
      await mongoDb.collection("donations").insertOne({
        donation_id: donationId,
        order_id: orderId,
        frequency,
        amount,
        currency: "INR",
        donor_name,
        donor_email,
        donor_phone,
        donor_address,
        is_anonymous,
        consent_accepted: true,
        status: "pending",
        payment_mode: paymentMode,
        created_at: new Date(),
      });
    }

    const supabase = createAdminSupabaseClient();
    if (supabase) {
      const { data: don } = await supabase
        .from("donations")
        .insert({
          frequency,
          amount,
          currency: "INR",
          donor_name,
          donor_email,
          donor_phone,
          donor_address,
          is_anonymous,
          consent_accepted: true,
          status: "pending",
          payment_mode: paymentMode,
        })
        .select("id")
        .single();

      if (don?.id) {
        donationId = don.id;
        await supabase.from("payment_transactions").insert({
          donation_id: don.id,
          provider: "razorpay",
          provider_order_id: orderId,
          amount,
          currency: "INR",
          status: "created",
        });
      }
    }

    return NextResponse.json({
      donation_id: donationId,
      order_id: orderId,
      amount_paise: amountPaise,
      razorpay_key: hasValidRzp ? rzpKey : null,
      simulated,
      mode: paymentMode,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
