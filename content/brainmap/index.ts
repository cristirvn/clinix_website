import type { Locale } from "@/lib/i18n";
import type { BrainmapPage } from "./types";
import { BRAINMAP_RO } from "./ro";
import { BRAINMAP_EN } from "./en";

export type { BrainmapPage };

export function getBrainmapPage(locale: Locale): BrainmapPage {
  return locale === "en" ? BRAINMAP_EN : BRAINMAP_RO;
}
