import sharp from "sharp";

export interface ImageKitUploadResult {
  url: string;
  fileId: string;
  name: string;
  size: number;
  width?: number;
  height?: number;
  folder: string;
}

export function isImageKitConfigured(): boolean {
  return Boolean(
    process.env.IMAGEKIT_PRIVATE_KEY &&
      process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT
  );
}

/**
 * Compresses an image buffer using Sharp (resizes max width 1920px, converts to WebP q=80)
 * and uploads it into the `/oryveth` folder on ImageKit.
 */
export async function compressAndUploadToImageKit(
  inputBuffer: Buffer,
  originalName: string
): Promise<ImageKitUploadResult> {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("IMAGEKIT_PRIVATE_KEY is not configured.");
  }

  // Compress and convert to WebP for optimal web delivery
  const compressedBuffer = await sharp(inputBuffer)
    .rotate()
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 80, effort: 4 })
    .toBuffer();

  const baseName = originalName.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-");
  const webpFileName = `${baseName || "oryveth-media"}.webp`;

  const formData = new FormData();
  const blob = new Blob([new Uint8Array(compressedBuffer)], { type: "image/webp" });
  formData.append("file", blob, webpFileName);
  formData.append("fileName", webpFileName);
  formData.append("folder", "/oryveth");
  formData.append("useUniqueFileName", "true");

  const authHeader = `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`;

  const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
    method: "POST",
    headers: {
      Authorization: authHeader,
    },
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ImageKit upload failed: ${errText}`);
  }

  const data = await res.json();
  return {
    url: data.url,
    fileId: data.fileId,
    name: data.name,
    size: data.size,
    width: data.width,
    height: data.height,
    folder: "/oryveth",
  };
}

/**
 * Applies ImageKit CDN automatic format + compression transformation parameters.
 */
export function getOptimizedImageKitUrl(url: string, width?: number): string {
  if (!url.includes("ik.imagekit.io")) return url;
  const tr = width ? `tr=f-auto,q-80,w-${width}` : "tr=f-auto,q-80";
  return url.includes("?") ? `${url}&${tr}` : `${url}?${tr}`;
}
