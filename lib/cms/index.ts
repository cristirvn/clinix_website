import "server-only";
import { cache } from "react";
import { readCmsPublic } from "./store";
import { isShowable, type CmsTestimonial, type TestimonialPage } from "./types";
import { bioParagraphs, type TeamBioId } from "@/content/team";

export type { CmsData, CmsTestimonial } from "./types";

/** Admin-managed content for public pages (one read per request / build). */
export const getCms = cache(readCmsPublic);

/** A service or psychotherapist page's visible testimonials, in order. (Its video comes from the site-wide video links.) */
export async function getServiceTestimonials(slug: TestimonialPage): Promise<CmsTestimonial[]> {
  return (await getCms()).testimonials.filter((t) => isShowable(t) && t.services.includes(slug));
}

/** Every visible testimonial (for /testimoniale). */
export async function getAllCmsTestimonials(): Promise<CmsTestimonial[]> {
  return (await getCms()).testimonials.filter(isShowable);
}

/** A team member's page description from /admin, as paragraphs; null → keep the site's text. */
export async function getTeamBio(id: TeamBioId, locale: "ro" | "en"): Promise<string[] | null> {
  const b = (await getCms()).team[id];
  const text = locale === "en" ? b?.en : b?.ro;
  if (!text) return null;
  return bioParagraphs(text);
}

/** The link each Google review card opens (by index); missing → the clinic's Google page. */
export async function getReviewLinks(): Promise<Record<string, string>> {
  return (await getCms()).reviews;
}
