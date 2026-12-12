"use client";

import type { Locale } from "@/lib/i18n";
import { captureUtm, getUtm } from "@/lib/utm";

/**
 * Which GoHighLevel webhook a form goes to (see `.env.example`):
 *  quiz → the 9 tests · brainmap → /brainmap + /lp/* · emsella → /lp/emsella ·
 *  neurofit → /neurofit · contact → everything else
 */
export type LeadGroup = "quiz" | "brainmap" | "emsella" | "neurofit" | "contact";

export interface LeadPayload {
  group: LeadGroup;
  /** Stable id of the exact form, e.g. "test-somn", "lp-stres", "brainmap-general". Becomes a GHL tag. */
  form: string;
  locale: Locale;
  name: string;
  phone: string;
  email?: string;
  /** Extra answers → flattened into GHL custom fields (keys are kept as-is). */
  fields?: Record<string, string>;
  /** Must be true — every form has a consent checkbox. */
  consent: boolean;
  /** Honeypot — leave empty. */
  website?: string;
}

/**
 * POST a lead to `/api/lead`. Resolves `true` on success. The visit's ad tags
 * (UTM, gclid, fbclid — `lib/utm.ts`) ride along as hidden fields.
 */
export async function submitLead(payload: LeadPayload): Promise<boolean> {
  try {
    captureUtm();
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        fields: { ...getUtm(), ...payload.fields },
        page: typeof window !== "undefined" ? window.location.href : "",
      }),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (res.ok && data?.ok) {
      trackLead(payload.form);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function trackLead(form: string) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
  w.gtag?.("event", "generate_lead", { form });
  const ads = process.env.NEXT_PUBLIC_GADS_ID;
  const label = process.env.NEXT_PUBLIC_GADS_CONVERSION_LABEL;
  if (ads && label) w.gtag?.("event", "conversion", { send_to: `${ads}/${label}` });
  w.fbq?.("track", "Lead", { content_name: form });
}

/**
 * After a successful submit the form is swapped for a shorter confirmation.
 * Centre it on screen (clear of the sticky header) and focus it, so the
 * visitor sees it instead of being left further down the page.
 */
export function showDone(el: HTMLElement | null): void {
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  el.focus({ preventScroll: true });
}
