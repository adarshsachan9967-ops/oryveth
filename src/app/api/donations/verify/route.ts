import { NextResponse } from "next/server";
import crypto from "crypto";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getMongoDb } from "@/lib/mongodb";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      donation_id,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      simulated,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id) {
      return NextResponse.json(
        { verified: false, error: "Missing payment identifiers" },
        { status: 400 }
      );
    }

    const rzpSecret = process.env.RAZORPAY_KEY_SECRET;
    let isValid = false;

    if (simulated && process.env.NEXT_PUBLIC_PAYMENT_MODE !== "live") {
      isValid = true;
    } else if (rzpSecret && razorpay_signature) {
      const expected = crypto
        .createHmac("sha256", rzpSecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");
      isValid = expected === razorpay_signature;
    }

    if (!isValid) {
      return NextResponse.json(
        { verified: false, error: "Signature verification failed" },
        { status: 400 }
      );
    }

    const receiptNumber = `ORY-${new Date().getFullYear()}-${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    const mongoDb = await getMongoDb();
    if (mongoDb && donation_id) {
      await mongoDb.collection("donations").updateOne(
        { donation_id },
        {
          $set: {
            status: "verified",
            receipt_number: receiptNumber,
            provider_payment_id: razorpay_payment_id,
            updated_at: new Date(),
          },
        }
      );
    }

    const supabase = createAdminSupabaseClient();
    if (supabase && donation_id) {
      // Idempotency check
      const { data: existing } = await supabase
        .from("donations")
        .select("status, receipt_number")
        .eq("id", donation_id)
        .single();

      if (existing?.status === "verified") {
        return NextResponse.json({
          verified: true,
          receipt_number: existing.receipt_number,
        });
      }

      await supabase
        .from("donations")
        .update({
          status: "verified",
          receipt_number: receiptNumber,
        })
        .eq("id", donation_id);

      await supabase
        .from("payment_transactions")
        .update({
          provider_payment_id: razorpay_payment_id,
          provider_signature: razorpay_signature || "test_mode",
          status: "captured",
        })
        .eq("provider_order_id", razorpay_order_id);
    }

    return NextResponse.json({
      verified: true,
      receipt_number: receiptNumber,
    });
  } catch {
    return NextResponse.json(
      { verified: false, error: "Verification error" },
      { status: 500 }
    );
  }
}
