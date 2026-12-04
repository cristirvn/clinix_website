import type { ImageKey, VideoKey } from "@/content/media";
import type { CtaBandContent, PageHeroContent, PageSeo } from "@/content/pages/blocks";
import type { ServiceSlug } from "@/content/services/types";

/**
 * `/aparatura` — "Cum funcționează aparatele": one section per device the
 * clinic uses. This file is language-neutral (ids, media, links); the copy
 * lives in `ro/equipment.ts` + `en/equipment.ts` (same `EquipmentContent`).
 *
 * MOCKUP: the copy is a realistic first draft for the clinic to correct. The
 * video, the photo and every text field of a device can be changed from
 * /admin ("Pagina Aparatură") without a deploy; empty fields keep this copy.
 */

/** Page order. Each id is also the section anchor (`/aparatura#tavns`) and the service slug. */
export const DEVICE_IDS = ["brainmap", "neurofeedback", "tavns", "tpbm", "ces", "emsella"] as const satisfies readonly ServiceSlug[];
export type DeviceId = (typeof DEVICE_IDS)[number];

export const isDeviceId = (v: unknown): v is DeviceId => typeof v === "string" && (DEVICE_IDS as readonly string[]).includes(v);

/** Shared media per device (one entry serves both languages; set from /admin). */
export const DEVICE_MEDIA: Record<DeviceId, { video: VideoKey; image: ImageKey }> = {
  brainmap: { video: "equipmentBrainmap", image: "equipmentBrainmap" },
  neurofeedback: { video: "equipmentNeurofeedback", image: "equipmentNeurofeedback" },
  tavns: { video: "equipmentTavns", image: "equipmentTavns" },
  tpbm: { video: "equipmentTpbm", image: "equipmentTpbm" },
  ces: { video: "equipmentCes", image: "equipmentCes" },
  emsella: { video: "equipmentEmsella", image: "equipmentEmsella" },
};

/** Internal path of a device's section, for links from other pages. */
export const deviceHref = (id: DeviceId) => `/aparatura#${id}`;

/** The text fields of a device the clinic can override from /admin. */
export const DEVICE_TEXT_FIELDS = ["tagline", "intro", "steps", "feel", "duration", "model"] as const;
export type DeviceTextField = (typeof DEVICE_TEXT_FIELDS)[number];

export interface DeviceCopy {
  /** Device / technology name, as on its service page. */
  name: string;
  /** One or two words: what kind of device it is ("Evaluare", "Antrenament"). */
  kind: string;
  /** One line: what it is. */
  tagline: string;
  /** How it works, in one or two short sentences (client, Dec 2026: keep it short — the service page has the rest). */
  intro: string;
  /** 3 short steps of a session, a few words each. */
  steps: string[];
  /** What you feel during the session. */
  feel: string;
  /** "Cam 30 de minute". */
  duration: string;
  /** The device used (make / model). "[…]" = still to be filled in by the clinic. */
  model: string;
  /** Title of the video (player label). */
  videoTitle: string;
  /** Label of the link to the device's service page. */
  serviceLink: string;
}

export interface EquipmentContent {
  seo: PageSeo;
  hero: PageHeroContent;
  /** Labels shared by every device section. */
  labels: {
    /** aria-label of the in-page device index. */
    index: string;
    how: string;
    feel: string;
    duration: string;
    model: string;
  };
  devices: Record<DeviceId, DeviceCopy>;
  cta: CtaBandContent;
}
