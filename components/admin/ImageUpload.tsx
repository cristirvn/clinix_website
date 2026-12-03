"use client";

import { useRef, useState } from "react";
import { upload, uploadPresigned } from "@vercel/blob/client";
import { IMAGE_UPLOAD_TYPES, MAX_IMAGE_BYTES } from "@/lib/cms/types";
import { btn, hint } from "./ui";
import type { UploadMode } from "./VideoUpload";

/** Longest side of a photo after the in-browser shrink (sharp on large screens, light to load). */
const MAX_SIDE = 2400;
/** Files bigger than this are not even opened (a camera RAW, a scan…). */
const MAX_INPUT_BYTES = 40 * 1024 * 1024;

const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };

function baseName(name: string): string {
  return (
    name
      .replace(/\.[^.]+$/, "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "foto"
  );
}

const toBlob = (canvas: HTMLCanvasElement, type: string, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

/**
 * Phone photos are often 4–12 MB: shrink to at most 2400 px on the long side
 * and re-encode (WebP, or JPEG where the browser cannot write WebP). This also
 * drops the photo's hidden metadata (e.g. GPS location). Small files, or any
 * failure, keep the original.
 */
async function prepare(file: File): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size <= 1.5 * 1024 * 1024) {
      bitmap.close();
      return file;
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return file;
    }
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    let out = await toBlob(canvas, "image/webp", 0.85);
    if (!out || out.type !== "image/webp") {
      // JPEG has no transparency: put a white ground under it first.
      ctx.globalCompositeOperation = "destination-over";
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      out = await toBlob(canvas, "image/jpeg", 0.86);
    }
    bitmap.close();
    return out && out.size < file.size ? out : file;
  } catch {
    return file;
  }
}

/**
 * "Încarcă fotografie de pe calculator / telefon": shrinks the photo in the
 * browser, sends it straight to Vercel Blob and hands back its link, which the
 * card then saves like a pasted link.
 */
export function ImageUpload({ mode, disabled, onUploaded }: { mode: UploadMode; disabled?: boolean; onUploaded: (url: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (mode === "none")
    return <p className={hint}>Încărcarea directă a fotografiilor nu e activă încă pe server. Până atunci, lipește un link către fotografie (care începe cu https://).</p>;

  const start = async (file: File) => {
    setError(null);
    if (!IMAGE_UPLOAD_TYPES.includes(file.type)) return setError("Alege o fotografie .jpg, .png, .webp sau .avif.");
    if (file.size > MAX_INPUT_BYTES) return setError("Fișierul e prea mare (maxim 40 MB). Alege o fotografie normală, de pe telefon sau aparat.");
    setProgress(0);
    try {
      const blob = await prepare(file);
      if (blob.size > MAX_IMAGE_BYTES) {
        setProgress(null);
        return setError("Fotografia e prea mare chiar și după micșorare (maxim 8 MB). Exportă-o la o calitate mai mică.");
      }
      const type = blob.type || file.type;
      const pathname = `image/${baseName(file.name)}.${EXT[type] ?? "jpg"}`;
      const options = {
        access: "public" as const,
        handleUploadUrl: "/api/admin/upload",
        contentType: type,
        onUploadProgress: ({ percentage }: { percentage: number }) => setProgress(Math.round(percentage)),
      };
      const result = mode === "token" ? await upload(pathname, blob, options) : await uploadPresigned(pathname, blob, options);
      setProgress(null);
      onUploaded(result.url);
    } catch (err) {
      console.error("[upload]", err);
      setProgress(null);
      setError("Încărcarea nu a reușit. Verifică internetul și încearcă din nou.");
    }
  };

  const busy = progress !== null;
  return (
    <div>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,.jpg,.jpeg,.png,.webp,.avif"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (f) void start(f);
        }}
      />
      <button type="button" className={btn.outline} disabled={disabled || busy} onClick={() => input.current?.click()}>
        <span aria-hidden="true">⬆</span>
        {busy ? `Se încarcă… ${progress}%` : "Încarcă fotografie de pe calculator / telefon"}
      </button>
      {busy && (
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-bg-alt" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress ?? 0} aria-label="Încărcare fotografie">
          <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${progress}%` }} />
        </div>
      )}
      {error && <p className="mt-2 font-semibold text-danger">{error}</p>}
    </div>
  );
}
