import type { EquipmentContent } from "@/content/pages/equipment";

/**
 * `/aparatura` — MOCKUP copy (first draft for the clinic to correct).
 * Rules: plain words, short sentences; no "tratament" / "tratează" /
 * "diagnostic" / medical promises — the devices measure, train and support.
 * Values in "[…]" are still to be filled in by the clinic (also from /admin).
 */
export const equipment: EquipmentContent = {
  seo: {
    title: "Aparatura — cum funcționează aparatele",
    description:
      "BrainMap (qEEG), neurofeedback, taVNS, tPBM, CES și EmSella: ce face fiecare aparat, cum decurge o ședință și ce simți. Emmanuel CliniX, București.",
  },
  hero: {
    eyebrow: "Aparatura",
    title: "Cum funcționează aparatele noastre",
    lead: "Fiecare aparat, pe scurt: ce este, cum decurge o ședință și ce simți.",
  },
  labels: {
    index: "Alege aparatul",
    how: "Cum funcționează",
    feel: "Ce simți în timpul ședinței",
    duration: "Cât durează",
    model: "Aparatul folosit",
  },
  devices: {
    brainmap: {
      name: "BrainMap · qEEG",
      kind: "Evaluare",
      tagline: "O cască cu senzori care pune activitatea creierului pe o hartă.",
      intro: "Casca doar citește semnalele creierului. Nu trimite nimic spre el.",
      steps: [
        "Îți punem casca pe cap.",
        "Stai liniștit câteva minute, cu ochii închiși, apoi deschiși.",
        "Specialistul îți explică harta pe loc.",
      ],
      feel: "Doar casca pe cap. Nu doare.",
      duration: "Cam 30 de minute",
      model: "Casca iMediSync [modelul exact, de completat]",
      videoTitle: "Cum funcționează casca BrainMap",
      serviceLink: "Totul despre BrainMap",
    },
    neurofeedback: {
      name: "Neurofeedback",
      kind: "Antrenament",
      tagline: "Creierul își vede activitatea pe ecran și învață un ritm mai stabil.",
      intro: "Când creierul prinde ritmul bun, imaginea sau sunetul se schimbă. Așa învață, ședință cu ședință.",
      steps: [
        "Pornim de la harta ta BrainMap.",
        "Îți punem câțiva senzori pe cap.",
        "Te uiți la un film care răspunde creierului tău.",
      ],
      feel: "Nimic deosebit. Stai relaxat și urmărești ecranul.",
      duration: "30–45 de minute",
      model: "[Aparatul de neurofeedback, de completat]",
      videoTitle: "Cum funcționează neurofeedback-ul",
      serviceLink: "Totul despre neurofeedback",
    },
    tavns: {
      name: "taVNS",
      kind: "Stimulare blândă",
      tagline: "Un electrod mic, prins pe ureche ca un clips.",
      intro: "Impulsuri foarte slabe ajung la nervul vag, care ajută corpul să se liniștească. Nu înțeapă.",
      steps: [
        "Prindem electrodul pe ureche.",
        "Reglăm împreună intensitatea.",
        "Stai relaxat până la final.",
      ],
      feel: "O furnicătură ușoară sau nimic.",
      duration: "Cam 20–30 de minute",
      model: "[Aparatul taVNS, de completat]",
      videoTitle: "Cum funcționează aparatul taVNS",
      serviceLink: "Totul despre taVNS",
    },
    tpbm: {
      name: "tPBM",
      kind: "Lumină",
      tagline: "O cască ușoară cu lumină infraroșie.",
      intro: "Lumina trece prin piele și os până la creier. Fără radiații.",
      steps: [
        "Ne spui ce medicamente iei.",
        "Îți punem casca pe cap.",
        "Pornim programul stabilit pentru tine.",
      ],
      feel: "O căldură ușoară sau nimic. Nu doare.",
      duration: "Cam 20 de minute",
      model: "Casca iMediSync [modelul exact, de completat]",
      videoTitle: "Cum funcționează casca tPBM",
      serviceLink: "Totul despre tPBM",
    },
    ces: {
      name: "CES",
      kind: "Stimulare blândă",
      tagline: "Un aparat mic, cu două clipsuri pe urechi.",
      intro: "Un curent foarte slab, pe care mulți nici nu îl simt. Sprijin pentru relaxare și somn.",
      steps: [
        "Prindem clipsurile de urechi.",
        "Reglăm intensitatea împreună.",
        "Stai relaxat până la final.",
      ],
      feel: "Nimic sau o furnicătură ușoară. Unii adorm.",
      duration: "Cam 20–40 de minute",
      model: "[Aparatul CES, de completat]",
      videoTitle: "Cum funcționează aparatul CES",
      serviceLink: "Totul despre CES",
    },
    emsella: {
      name: "EmSella",
      kind: "Planșeu pelvin",
      tagline: "Un scaun care antrenează planșeul pelvin, în timp ce stai îmbrăcat.",
      intro: "Un câmp electromagnetic face mușchii pelvisului să se contracte puternic, inclusiv cei de adâncime.",
      steps: [
        "Te așezi pe scaun, îmbrăcat.",
        "Specialistul pornește programul.",
        "După 28 de minute îți continui ziua.",
      ],
      feel: "Contracții puternice, dar nedureroase.",
      duration: "28 de minute",
      model: "BTL EmSella",
      videoTitle: "Cum funcționează scaunul EmSella",
      serviceLink: "Totul despre EmSella",
    },
  },
  cta: {
    title: "Totul pornește de la harta creierului tău",
    text: "Întâi măsurăm cu BrainMap. Apoi îți spunem sincer dacă vreunul dintre aparate ți s-ar potrivi.",
    primary: { label: "Programează BrainMap →", href: "/brainmap" },
  },
};
