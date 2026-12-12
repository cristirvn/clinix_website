"use client";

import { useEffect } from "react";
import { captureUtm } from "@/lib/utm";

/** Remembers the ad tags of the landing page for this visit (see `lib/utm.ts`). */
export function UtmCapture() {
  useEffect(() => captureUtm(), []);
  return null;
}
