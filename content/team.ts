import type { ImageKey, VideoKey } from "@/content/media";
import type { LocationId } from "@/lib/locations";

/**
 * The team, language-neutral: who works at which location, their portrait
 * (`content/media.ts`, replaceable from /admin) and their own page. Names,
 * roles and texts per language: `content/pages/{ro,en}/team.ts`.
 *
 * Own pages: the two psychotherapists have their landing page
 * (`/psihoterapeut/<id>`); the two Cristians have a profile page
 * (`/echipa/<id>`: video + description). The description on all four pages
 * can be rewritten from /admin ("Echipa").
 */
export const TEAM_MEMBER_IDS = [
  "cristian-cotorceanu",
  "patricia-cihodaru",
  "cristian-petrescu",
  "tatiana-dogaru",
  "marcela",
  "aniela-sircu",
] as const;
export type TeamMemberId = (typeof TEAM_MEMBER_IDS)[number];

/** Members with a profile page on `/echipa/<id>`. */
export const TEAM_PROFILE_IDS = ["cristian-cotorceanu", "cristian-petrescu"] as const;
export type TeamProfileId = (typeof TEAM_PROFILE_IDS)[number];

/** Members whose page description the clinic edits in /admin. */
export const TEAM_BIO_IDS = ["cristian-cotorceanu", "patricia-cihodaru", "cristian-petrescu", "aniela-sircu"] as const;
export type TeamBioId = (typeof TEAM_BIO_IDS)[number];

export interface TeamMemberMeta {
  photo: ImageKey;
  /** The clinics they work at (`lib/locations.ts`). */
  locations: readonly LocationId[];
  /** Their own page (internal path), if any. */
  page: string | null;
  /** The video on their page. */
  video: VideoKey | null;
}

const BOTH = ["bucuresti", "londra"] as const;

export const TEAM_MEMBERS: Record<TeamMemberId, TeamMemberMeta> = {
  "cristian-cotorceanu": { photo: "teamCotorceanu", locations: BOTH, page: "/echipa/cristian-cotorceanu", video: "teamCotorceanu" },
  "patricia-cihodaru": { photo: "teamPatricia", locations: BOTH, page: "/psihoterapeut/patricia-cihodaru", video: "therapistPatriciaVsl" },
  "cristian-petrescu": { photo: "teamPetrescu", locations: BOTH, page: "/echipa/cristian-petrescu", video: "teamPetrescu" },
  "tatiana-dogaru": { photo: "teamTatiana", locations: ["bucuresti"], page: null, video: null },
  marcela: { photo: "teamMarcela", locations: ["londra"], page: null, video: null },
  "aniela-sircu": { photo: "teamAniela", locations: BOTH, page: "/psihoterapeut/aniela-sircu", video: "therapistAnielaVsl" },
};

export function isTeamProfileId(v: unknown): v is TeamProfileId {
  return typeof v === "string" && (TEAM_PROFILE_IDS as readonly string[]).includes(v);
}

export function isTeamBioId(v: unknown): v is TeamBioId {
  return typeof v === "string" && (TEAM_BIO_IDS as readonly string[]).includes(v);
}

/** A description typed in /admin → paragraphs (blank line or new line between them). */
export function bioParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n|\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
