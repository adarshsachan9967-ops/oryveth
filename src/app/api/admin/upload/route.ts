import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  compressAndUploadToImageKit,
  isImageKitConfigured,
} from "@/lib/imagekit";
import { getMongoDb } from "@/lib/mongodb";

export async function POST(req: Request) {
  if (!isImageKitConfigured()) {
    return NextResponse.json(
      { error: "ImageKit is not configured in environment variables." },
      { status: 503 }
    );
  }

  // Require authenticated admin when Supabase is configured; allow local dev preview when not configured
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  } else if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image files are supported." },
        { status: 400 }
      );
    }

    if (file.size > 15 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Image exceeds 15MB limit." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Compresses to WebP (max 1920px, q=80) and saves in ImageKit `/oryveth` folder
    const uploaded = await compressAndUploadToImageKit(buffer, file.name);

    // Record upload metadata in MongoDB Atlas if connected
    const mongoDb = await getMongoDb();
    if (mongoDb) {
      await mongoDb.collection("media_uploads").insertOne({
        ...uploaded,
        original_name: file.name,
        original_size: file.size,
        created_at: new Date(),
      });
    }

    return NextResponse.json({ ok: true, file: uploaded });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Image upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
