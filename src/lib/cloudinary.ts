import { createHash } from "crypto";
import { prisma } from "@/lib/prisma";

interface CloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

const CLOUDINARY_FOLDER = "flowguard-filters";

export function getCloudinaryConfig(): CloudinaryConfig | null {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (cloudName && apiKey && apiSecret) {
    return { cloudName, apiKey, apiSecret };
  }

  const cloudinaryUrl = process.env.CLOUDINARY_URL?.trim();
  if (cloudinaryUrl) {
    const match = cloudinaryUrl.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
    if (match) {
      return {
        apiKey: match[1],
        apiSecret: match[2],
        cloudName: match[3],
      };
    }
  }

  return null;
}

function signCloudinaryParams(
  params: Record<string, string>,
  apiSecret: string
): string {
  const sorted = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  return createHash("sha1")
    .update(`${sorted}${apiSecret}`)
    .digest("hex");
}

function withDeliveryOptimization(secureUrl: string): string {
  const marker = "/image/upload/";
  const idx = secureUrl.indexOf(marker);
  if (idx === -1) return secureUrl;

  const prefix = secureUrl.slice(0, idx + marker.length);
  const rest = secureUrl.slice(idx + marker.length);
  if (rest.startsWith("f_auto,q_auto")) return secureUrl;

  return `${prefix}f_auto,q_auto/${rest}`;
}

export function extractCloudinaryPublicId(imageUrl: string | null | undefined): string | null {
  if (!imageUrl || !imageUrl.includes("res.cloudinary.com")) {
    return null;
  }

  try {
    const parsed = new URL(imageUrl);
    const marker = "/image/upload/";
    const idx = parsed.pathname.indexOf(marker);
    if (idx === -1) return null;

    const afterUpload = parsed.pathname.slice(idx + marker.length);
    const segments = afterUpload.split("/").filter(Boolean);

    // Strip optional transformation segment(s) and version segment (e.g. v1734567890)
    const versionIdx = segments.findIndex((seg) => /^v\d+$/.test(seg));
    const publicSegments =
      versionIdx !== -1
        ? segments.slice(versionIdx + 1)
        : segments.filter((seg) => !seg.includes(",") && !/^[a-z]_/.test(seg));

    if (publicSegments.length === 0) return null;

    const joined = publicSegments.join("/");
    return joined.replace(/\.[^.]+$/, "");
  } catch {
    return null;
  }
}

export async function uploadToCloudinary(
  buffer: Buffer,
  filename: string
): Promise<string> {
  const config = getCloudinaryConfig();
  if (!config) {
    throw new Error("Cloudinary environment variables are not configured");
  }

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const transformation = "c_limit,w_1200,h_1200,q_auto:good";

  const paramsToSign: Record<string, string> = {
    folder: CLOUDINARY_FOLDER,
    timestamp,
    transformation,
  };

  const signature = signCloudinaryParams(paramsToSign, config.apiSecret);

  const formData = new FormData();
  const uint8 = new Uint8Array(buffer);
  formData.append("file", new Blob([uint8]), filename);
  formData.append("api_key", config.apiKey);
  formData.append("timestamp", timestamp);
  formData.append("folder", CLOUDINARY_FOLDER);
  formData.append("transformation", transformation);
  formData.append("signature", signature);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = (await res.json()) as {
    secure_url?: string;
    error?: { message?: string };
  };

  if (!res.ok || !data.secure_url) {
    throw new Error(data.error?.message || "Cloudinary upload failed");
  }

  return withDeliveryOptimization(data.secure_url);
}

export async function deleteFromCloudinaryByUrl(
  imageUrl: string | null | undefined
): Promise<void> {
  const config = getCloudinaryConfig();
  if (!config) return;

  const publicId = extractCloudinaryPublicId(imageUrl);
  if (!publicId) return;

  try {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const signature = signCloudinaryParams(
      { public_id: publicId, timestamp },
      config.apiSecret
    );

    const body = new URLSearchParams({
      public_id: publicId,
      api_key: config.apiKey,
      timestamp,
      signature,
    });

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${config.cloudName}/image/destroy`,
      {
        method: "POST",
        body,
      }
    );

    if (!res.ok) {
      console.warn("Cloudinary delete failed:", await res.text());
    }
  } catch (err) {
    console.warn("Cloudinary delete error:", err);
  }
}

export async function cleanupUnusedCloudinaryImage(
  imageUrl: string | null | undefined
): Promise<void> {
  if (!extractCloudinaryPublicId(imageUrl)) return;

  const [productRefs, categoryRefs] = await Promise.all([
    prisma.product.count({ where: { image: imageUrl! } }),
    prisma.category.count({ where: { image: imageUrl! } }),
  ]);

  if (productRefs === 0 && categoryRefs === 0) {
    await deleteFromCloudinaryByUrl(imageUrl);
  }
}
