import type { ImageKey, VideoKey } from "@/content/media";

/**
 * Every video place on the site, described for the /admin list: what it is and
 * where it shows. Typed as a full Record so a new key in `content/media.ts`
 * fails the build until it is described here (and so shows up in /admin).
 */
export interface VideoSlot {
  /** What the clinic calls it. */
  label: string;
  /** Pages it appears on, as shown in /admin. */
  where: string;
  /** One page to open and check it. */
  href: string;
}

const BRAINMAP_LPS = "/brainmap și cele 8 landing pages BrainMap (/lp/anxietate, /lp/panica, /lp/burnout, /lp/focus, /lp/dispozitie, /lp/migrene, /lp/stres, /lp/adictii)";

export const VIDEO_SLOTS: Record<VideoKey, VideoSlot> = {
  brainmapVsl: { label: "Video principal BrainMap (VSL)", where: BRAINMAP_LPS, href: "/brainmap" },
  testimonialErnesto: { label: "Testimonial video — Ernesto", where: "Acasă, landing pages BrainMap, Despre noi, Testimoniale", href: "/brainmap" },
  testimonialGabriela: { label: "Testimonial video — Gabriela", where: "Acasă, landing pages BrainMap, Despre noi, Testimoniale", href: "/brainmap" },
  testimonialPaulina: { label: "Testimonial video — Paulina", where: "Acasă, landing pages BrainMap, Despre noi, Testimoniale", href: "/brainmap" },

  neurofitVsl: { label: "Video principal NeuroFit (VSL)", where: "/neurofit", href: "/neurofit" },

  lpEmsellaVsl: { label: "Video principal EmSella (VSL)", where: "/lp/emsella", href: "/lp/emsella" },
  lpEmsellaTestimonial: { label: "Testimonial video EmSella", where: "/lp/emsella, Testimoniale", href: "/lp/emsella" },

  lpSomnVsl: { label: "Video principal Somn (VSL)", where: "/lp/somn", href: "/lp/somn" },
  lpSomnTestimonialMihai: { label: "Testimonial video — Mihai T.", where: "/lp/somn, Testimoniale", href: "/lp/somn" },
  lpSomnTestimonialSimona: { label: "Testimonial video — Simona V.", where: "/lp/somn, Testimoniale", href: "/lp/somn" },
  lpSomnTestimonialCristian: { label: "Testimonial video — Cristian B.", where: "/lp/somn, Testimoniale", href: "/lp/somn" },

  lpSomnBCaseStudy: { label: "Studiu de caz (sus pe pagină)", where: "/lp/somn-b", href: "/lp/somn-b" },
  lpSomnBHowWeWork: { label: "„Cum lucrăm împreună”", where: "/lp/somn-b/aplicatie", href: "/lp/somn-b/aplicatie" },
  lpSomnBTestimonialMihaela: { label: "Testimonial video — Mihaela", where: "/lp/somn-b, /lp/somn-b/aplicatie, Testimoniale", href: "/lp/somn-b" },
  lpSomnBTestimonialBogdan: { label: "Testimonial video — Bogdan", where: "/lp/somn-b, /lp/somn-b/aplicatie, Testimoniale", href: "/lp/somn-b" },
  lpSomnBTestimonialCorina: { label: "Testimonial video — Corina", where: "/lp/somn-b, /lp/somn-b/aplicatie, Testimoniale", href: "/lp/somn-b" },

  therapistPatriciaVsl: { label: "Video principal — Patricia Cihodaru (VSL)", where: "/psihoterapeut/patricia-cihodaru", href: "/psihoterapeut/patricia-cihodaru" },
  therapistAnielaVsl: { label: "Video principal — Aniela Sîrcu (VSL)", where: "/psihoterapeut/aniela-sircu", href: "/psihoterapeut/aniela-sircu" },

  teamCotorceanu: { label: "Video — Cristian Florin Cotorceanu", where: "Pagina lui din Echipă", href: "/echipa/cristian-cotorceanu" },
  teamPetrescu: { label: "Video — Dr. Cristian Petrescu", where: "Pagina lui din Echipă", href: "/echipa/cristian-petrescu" },

  childrenIntro: { label: "Video pentru părinți", where: "Pentru copii", href: "/pentru-copii" },
  serviceConsult: { label: "Video despre consult", where: "Cum funcționează", href: "/cum-functioneaza" },

  serviceBrainmap: { label: "Video explicativ BrainMap · qEEG", where: "Pagina serviciului BrainMap, Cum funcționează", href: "/servicii/brainmap" },
  serviceNeurofeedback: { label: "Video explicativ Neurofeedback", where: "Pagina serviciului Neurofeedback, Cum funcționează", href: "/servicii/neurofeedback" },
  serviceEmsella: { label: "Video explicativ EmSella", where: "Pagina serviciului EmSella, Cum funcționează", href: "/servicii/emsella" },
  serviceTavns: { label: "Video explicativ taVNS", where: "Pagina serviciului taVNS", href: "/servicii/tavns" },
  serviceTpbm: { label: "Video explicativ tPBM", where: "Pagina serviciului tPBM", href: "/servicii/tpbm" },
  serviceCes: { label: "Video explicativ CES", where: "Pagina serviciului CES", href: "/servicii/ces" },
  servicePsihoterapie: { label: "Video explicativ Psihoterapie", where: "Pagina serviciului Psihoterapie", href: "/servicii/psihoterapie" },
  servicePsihiatrie: { label: "Video explicativ Psihiatrie", where: "Pagina serviciului Psihiatrie", href: "/servicii/psihiatrie" },

  equipmentBrainmap: { label: "Aparat BrainMap · qEEG — cum funcționează", where: "Pagina Aparatură (secțiunea BrainMap)", href: "/aparatura#brainmap" },
  equipmentNeurofeedback: { label: "Aparat Neurofeedback — cum funcționează", where: "Pagina Aparatură (secțiunea Neurofeedback)", href: "/aparatura#neurofeedback" },
  equipmentTavns: { label: "Aparat taVNS — cum funcționează", where: "Pagina Aparatură (secțiunea taVNS)", href: "/aparatura#tavns" },
  equipmentTpbm: { label: "Aparat tPBM — cum funcționează", where: "Pagina Aparatură (secțiunea tPBM)", href: "/aparatura#tpbm" },
  equipmentCes: { label: "Aparat CES — cum funcționează", where: "Pagina Aparatură (secțiunea CES)", href: "/aparatura#ces" },
  equipmentEmsella: { label: "Scaunul EmSella — cum funcționează", where: "Pagina Aparatură (secțiunea EmSella)", href: "/aparatura#emsella" },
};

/** The /admin "Toate videoclipurile" list, grouped by page. */
export const VIDEO_GROUPS: Array<{ title: string; keys: VideoKey[] }> = [
  { title: "Landing pages BrainMap", keys: ["brainmapVsl", "testimonialErnesto", "testimonialGabriela", "testimonialPaulina"] },
  { title: "Landing page EmSella", keys: ["lpEmsellaVsl", "lpEmsellaTestimonial"] },
  { title: "Landing page Somn", keys: ["lpSomnVsl", "lpSomnTestimonialMihai", "lpSomnTestimonialSimona", "lpSomnTestimonialCristian"] },
  {
    title: "Landing page Somn B",
    keys: ["lpSomnBCaseStudy", "lpSomnBHowWeWork", "lpSomnBTestimonialMihaela", "lpSomnBTestimonialBogdan", "lpSomnBTestimonialCorina"],
  },
  { title: "Psihoterapeuți și echipă", keys: ["therapistPatriciaVsl", "therapistAnielaVsl", "teamCotorceanu", "teamPetrescu"] },
  { title: "Alte pagini", keys: ["childrenIntro", "serviceConsult"] },
  {
    title: "Pagini de servicii",
    keys: ["serviceBrainmap", "serviceNeurofeedback", "serviceEmsella", "serviceTavns", "serviceTpbm", "serviceCes", "servicePsihoterapie", "servicePsihiatrie"],
  },
  {
    title: "Pagina Aparatură",
    keys: ["equipmentBrainmap", "equipmentNeurofeedback", "equipmentTavns", "equipmentTpbm", "equipmentCes", "equipmentEmsella"],
  },
];

/**
 * Every photo place on the site (`content/media.ts` IMAGES), described for the
 * /admin "Toate fotografiile" list. A full Record, like VIDEO_SLOTS: a new
 * image key fails the build until it is described here.
 */
export type ImageSlot = VideoSlot;

const SERVICE_CARDS = "cardurile de servicii (Acasă și pagina Servicii)";

export const IMAGE_SLOTS: Record<ImageKey, ImageSlot> = {
  homeHero: { label: "Fotografia mare de sus, prima pagină", where: "Acasă (sus)", href: "/" },
  helmet: { label: "Casca iMediSync (NeuroFit)", where: "Acasă (secțiunea NeuroFit)", href: "/" },
  consult: { label: "Consult în cabinet", where: "Acasă (secțiunea de final)", href: "/" },
  scan: {
    label: "Harta BrainMap pe laptop",
    where: "Acasă (Cum începi), Cum funcționează (sus), pagina Servicii (cardul BrainMap), articolul despre BrainMap",
    href: "/cum-functioneaza",
  },
  neurofeedback: { label: "Semnalul EEG pe tabletă", where: `${SERVICE_CARDS}: Neurofeedback`, href: "/servicii" },
  tavns: { label: "Pacientă cu electrod la ureche (taVNS)", where: `${SERVICE_CARDS}: taVNS`, href: "/servicii" },
  tpbm: { label: "Ședință tPBM", where: `${SERVICE_CARDS}: tPBM`, href: "/servicii" },
  portrait: { label: "Femeie privind pe fereastră", where: `${SERVICE_CARDS}: CES, articolul despre anxietate și panică`, href: "/servicii" },
  emsella: { label: "Scaunul EmSella și consola", where: "Pagina Servicii (cardul EmSella)", href: "/servicii" },
  consultCouch: { label: "Discuție cu un specialist (canapea)", where: `Echipa (sus), ${SERVICE_CARDS}: Psihoterapie`, href: "/echipa" },
  consultDesk: { label: "Consult la birou", where: "Pentru copii (sus), Pagina Servicii (cardul Psihiatrie)", href: "/pentru-copii" },
  consultWarm: { label: "Discuție cu un specialist", where: "Despre noi (sus)", href: "/despre-noi" },
  sleep: { label: "Om treaz în pat, noaptea", where: "Articolul despre somn", href: "/articole" },
  heroBrain: { label: "Creierul luminos (landing pages BrainMap)", where: BRAINMAP_LPS, href: "/brainmap" },

  teamCotorceanu: { label: "Portret — Cristian Florin Cotorceanu", where: "Echipă, pagina lui", href: "/echipa" },
  teamPatricia: { label: "Portret — Patricia Cihodaru", where: "Echipă", href: "/echipa" },
  teamPetrescu: { label: "Portret — Dr. Cristian Petrescu", where: "Echipă, pagina lui", href: "/echipa" },
  teamTatiana: { label: "Portret — Tatiana Dogaru", where: "Echipă (București)", href: "/bucuresti/echipa" },
  teamMarcela: { label: "Portret — Marcela", where: "Echipă (Londra)", href: "/londra/echipa" },
  teamAniela: { label: "Portret — Aniela Sîrcu", where: "Echipă", href: "/echipa" },

  equipmentBrainmap: { label: "Fotografie aparat BrainMap · qEEG", where: "Pagina Aparatură (secțiunea BrainMap)", href: "/aparatura#brainmap" },
  equipmentNeurofeedback: { label: "Fotografie aparat Neurofeedback", where: "Pagina Aparatură (secțiunea Neurofeedback)", href: "/aparatura#neurofeedback" },
  equipmentTavns: { label: "Fotografie aparat taVNS", where: "Pagina Aparatură (secțiunea taVNS)", href: "/aparatura#tavns" },
  equipmentTpbm: { label: "Fotografie casca tPBM", where: "Pagina Aparatură (secțiunea tPBM)", href: "/aparatura#tpbm" },
  equipmentCes: { label: "Fotografie aparat CES", where: "Pagina Aparatură (secțiunea CES)", href: "/aparatura#ces" },
  equipmentEmsella: { label: "Fotografie scaunul EmSella", where: "Pagina Aparatură (secțiunea EmSella)", href: "/aparatura#emsella" },
};

/** The /admin "Toate fotografiile" list, grouped by page. Every key appears once. */
export const IMAGE_GROUPS: Array<{ title: string; keys: ImageKey[] }> = [
  {
    title: "Pagina Aparatură",
    keys: ["equipmentBrainmap", "equipmentNeurofeedback", "equipmentTavns", "equipmentTpbm", "equipmentCes", "equipmentEmsella"],
  },
  { title: "Echipa", keys: ["teamCotorceanu", "teamPatricia", "teamPetrescu", "teamTatiana", "teamMarcela", "teamAniela"] },
  { title: "Prima pagină", keys: ["homeHero", "helmet", "consult", "scan"] },
  { title: "Cardurile de servicii", keys: ["neurofeedback", "tavns", "tpbm", "portrait", "emsella"] },
  { title: "Sus pe paginile interioare", keys: ["consultWarm", "consultCouch", "consultDesk"] },
  { title: "Articole și landing pages", keys: ["sleep", "heroBrain"] },
];
