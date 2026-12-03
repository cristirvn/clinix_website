"use client";

import { createContext, useContext } from "react";
import type { ImageKey } from "@/content/media";

/** Photo links set in /admin, by `content/media.ts` IMAGES key. */
export type ImageOverrides = Partial<Record<ImageKey, string>>;

const ImageOverridesContext = createContext<ImageOverrides>({});

/** Hands the photo links set in /admin to every <Photo> on the page. */
export function ImageOverridesProvider({ value, children }: { value: ImageOverrides; children: React.ReactNode }) {
  return <ImageOverridesContext.Provider value={value}>{children}</ImageOverridesContext.Provider>;
}

/** The /admin photo links (empty outside the provider). */
export const useImageOverrides = () => useContext(ImageOverridesContext);
