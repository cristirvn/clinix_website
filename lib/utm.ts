"use client";

/**
 * Ad source of the visit (UTM tags, Google / Meta click ids), kept for the
 * browser session from the page the visitor landed on, and sent with every
 * lead as hidden fields (`submitLead`), so GoHighLevel shows which ad
 * brought them. A later landing with new tags replaces the old ones.
 */
const KEY = "clinix:utm";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

export function captureUtm(): void {
  try {
    const q = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const p of PARAMS) {
      const v = q.get(p);
      if (v) found[p] = v.slice(0, 200);
    }
    if (Object.keys(found).length) {
      found.utm_landing = window.location.pathname.slice(0, 200);
      sessionStorage.setItem(KEY, JSON.stringify(found));
    }
  } catch {
    // Private mode / storage off: nothing to keep.
  }
}

export function getUtm(): Record<string, string> {
  try {
    const raw = JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as unknown;
    if (!raw || typeof raw !== "object") return {};
    return Object.fromEntries(Object.entries(raw as Record<string, unknown>).filter((e): e is [string, string] => typeof e[1] === "string"));
  } catch {
    return {};
  }
}
