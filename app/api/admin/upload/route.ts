import { handleUpload, handleUploadPresigned, type HandleUploadBody } from "@vercel/blob/client";
import { issueSignedToken } from "@vercel/blob";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/cms/auth";
import { IMAGE_UPLOAD_TYPES, MAX_IMAGE_BYTES, MAX_VIDEO_BYTES, VIDEO_UPLOAD_TYPES } from "@/lib/cms/types";
import { uploadMode } from "@/lib/cms/upload";

/**
 * /admin uploads go straight from the browser to Vercel Blob (videos are far
 * bigger than a function request may be); this route only hands out a
 * short-lived permission for ONE file, and only to a logged-in admin:
 *  - `video/<name>.(mp4|mov|webm|m4v)` — video types only, up to 2 GB;
 *  - `image/<name>.(jpg|jpeg|png|webp|avif)` — photo types only, up to 8 MB.
 * The rules follow the requested path, and Blob enforces the content type and
 * size of the actual upload against them.
 *
 *  - "token" mode: the store's BLOB_READ_WRITE_TOKEN signs a client token.
 *  - "presigned" mode: stores connected with OIDC (BLOB_STORE_ID, no token)
 *    get a presigned upload URL instead.
 *
 * No upload-completed callback is used: the browser gets the file's URL back
 * and saves it in the testimonial / video slot through the normal admin action.
 */
const RULES = [
  { path: /^video\/[a-z0-9][a-z0-9-]{0,80}\.(mp4|mov|webm|m4v)$/, types: VIDEO_UPLOAD_TYPES, max: MAX_VIDEO_BYTES },
  { path: /^image\/[a-z0-9][a-z0-9-]{0,80}\.(jpg|jpeg|png|webp|avif)$/, types: IMAGE_UPLOAD_TYPES, max: MAX_IMAGE_BYTES },
];

/** The upload rules for a requested file path; anything else is refused. */
function rulesFor(pathname: string) {
  const rule = RULES.find((r) => r.path.test(pathname));
  if (!rule) throw new Error("Invalid file name");
  return rule;
}

export async function POST(request: Request): Promise<NextResponse> {
  if (!(await isAdmin())) return NextResponse.json({ error: "Sesiunea a expirat. Intră din nou în cont." }, { status: 401 });
  const mode = uploadMode();
  if (mode === "none") return NextResponse.json({ error: "Încărcarea de fișiere nu este configurată pe server." }, { status: 503 });

  const body = (await request.json()) as HandleUploadBody & { type: string };
  try {
    if (mode === "token") {
      const result = await handleUpload({
        body,
        request,
        onBeforeGenerateToken: async (pathname) => {
          const rule = rulesFor(pathname);
          return {
            allowedContentTypes: rule.types,
            maximumSizeInBytes: rule.max,
            addRandomSuffix: true,
            validUntil: Date.now() + 2 * 60 * 60 * 1000,
          };
        },
      });
      return NextResponse.json(result);
    }

    const result = await handleUploadPresigned({
      // Only checked for upload-completed callbacks, which this route never asks for.
      webhookPublicKey: process.env.BLOB_WEBHOOK_PUBLIC_KEY ?? "unused",
      body: body as Parameters<typeof handleUploadPresigned>[0]["body"],
      request,
      getSignedToken: async (pathname) => {
        const rule = rulesFor(pathname);
        const validUntil = Date.now() + 2 * 60 * 60 * 1000;
        const token = await issueSignedToken({
          pathname,
          operations: ["put"],
          allowedContentTypes: rule.types,
          maximumSizeInBytes: rule.max,
          validUntil,
        });
        return { token, urlOptions: { addRandomSuffix: true, allowedContentTypes: rule.types, maximumSizeInBytes: rule.max, validUntil } };
      },
    });
    return NextResponse.json(result);
  } catch (err) {
    console.error("[admin upload]", err);
    return NextResponse.json({ error: "Nu am putut pregăti încărcarea. Încearcă din nou." }, { status: 400 });
  }
}
