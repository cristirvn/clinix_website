/**
 * The clinic's locations (Dec 2026: Bucharest + London).
 *
 * Only two pages exist per location — the team (`/<loc>/echipa`) and services
 * & prices (`/<loc>/tarife`). Everything else on the site is location-neutral;
 * the footer and the contact page show the address of the location the
 * visitor picked.
 *
 * The visitor picks a location on the first visit (a "choose your clinic"
 * screen, with a hint from the IP country — never a forced redirect) and the
 * choice is kept in the `loc` cookie. `/echipa` and `/tarife` then send them
 * straight to their location's page (`proxy.ts`).
 *
 * Adding a location: add its id to `LOCATIONS` + an entry in `LOCATION_INFO`,
 * its English URL segment in `RO_TO_EN` (`lib/i18n.ts`), its team list
 * (`content/pages/{ro,en}/team.ts` → `byLocation`) and its prices
 * (`content/pages/{ro,en}/pricing.ts` → `byLocation`). TypeScript points at
 * every place still missing it.
 *
 * Dependency-free: `proxy.ts` imports it.
 */

export const LOCATIONS = ["bucuresti", "londra"] as const;
export type LocationId = (typeof LOCATIONS)[number];

/** Cookie with the visitor's chosen location (a year). */
export const LOCATION_COOKIE = "loc";
/** Cookie with the visitor's IP country (set by `proxy.ts` from Vercel's geo header) — only a hint for the chooser. */
export const GEO_COOKIE = "geo";

/** The pages that exist once per location: `/<loc>/<page>`. Internal (Romanian) segments. */
export const LOCATION_PAGES = ["echipa", "tarife"] as const;
export type LocationPage = (typeof LOCATION_PAGES)[number];

export interface LocationInfo {
  name: { ro: string; en: string };
  country: { ro: string; en: string };
  /** ISO country codes that suggest this location in the chooser. */
  countries: readonly string[];
  /** Street address; null until the clinic sends it. */
  address: string | null;
  mapsHref: string | null;
  /** The clinic's phone (shown) + `tel:` / WhatsApp links. */
  phone: string;
  phoneHref: string;
  whatsappHref: string;
}

export const LOCATION_INFO: Record<LocationId, LocationInfo> = {
  bucuresti: {
    name: { ro: "București", en: "Bucharest" },
    country: { ro: "România", en: "Romania" },
    countries: ["RO", "MD"],
    address: "Str. Pictor Alexandru Romano nr. 26, 030167 București",
    mapsHref: "https://maps.google.com/?q=Str.+Pictor+Alexandru+Romano+26,+Bucuresti",
    phone: "+40 790 099 070",
    phoneHref: "tel:+40790099070",
    whatsappHref: "https://wa.me/40790099070",
  },
  londra: {
    name: { ro: "Londra", en: "London" },
    country: { ro: "Marea Britanie", en: "United Kingdom" },
    countries: ["GB", "IE"],
    // From the clinic's WhatsApp Business card (Dec 2026). TODO(owner): the full postcode (only "HA8 7" was given).
    address: "67 High Street, Edgware, HA8 7, United Kingdom",
    mapsHref: "https://maps.google.com/?q=67+High+Street,+Edgware,+HA8,+United+Kingdom",
    phone: "+44 7879 797001",
    phoneHref: "tel:+447879797001",
    whatsappHref: "https://wa.me/447879797001",
  },
};

export function isLocationId(value: unknown): value is LocationId {
  return typeof value === "string" && (LOCATIONS as readonly string[]).includes(value);
}

export function isLocationPage(value: unknown): value is LocationPage {
  return typeof value === "string" && (LOCATION_PAGES as readonly string[]).includes(value);
}

/** The location to suggest for an IP country, if any. */
export function suggestLocation(country: string | null | undefined): LocationId | null {
  const c = (country ?? "").toUpperCase();
  if (!c) return null;
  return LOCATIONS.find((id) => LOCATION_INFO[id].countries.includes(c)) ?? null;
}

/** Internal path of a location page: `/bucuresti/echipa`. */
export function locationPath(loc: LocationId, page: LocationPage): string {
  return `/${loc}/${page}`;
}

/**
 * The internal path's location page, if it is one: `/londra/tarife` →
 * `{ loc: "londra", page: "tarife" }`. Anything else → null.
 */
export function parseLocationPath(internalPath: string): { loc: LocationId; page: LocationPage } | null {
  const [first, second, ...rest] = internalPath.split(/[?#]/)[0].split("/").filter(Boolean);
  if (rest.length || !isLocationId(first) || !isLocationPage(second)) return null;
  return { loc: first, page: second };
}

/** Cookie string that stores the visitor's location (client side). */
export function locationCookie(loc: LocationId): string {
  return `${LOCATION_COOKIE}=${loc}; path=/; max-age=31536000; samesite=lax`;
}
