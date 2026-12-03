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
    lead: "Fiecare aparat, pe scurt: ce este, cum decurge o ședință și ce simți. Ca să știi exact la ce să te aștepți înainte să vii.",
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
      tagline: "O cască cu senzori care ascultă activitatea electrică a creierului și o pune pe o hartă.",
      intro:
        "Senzorii din cască înregistrează semnalele electrice pe care creierul le produce în mod natural. Un program le compară cu valori de referință și le arată pe o hartă colorată. Casca doar citește. Nu trimite nimic spre creier.",
      steps: [
        "Te așezi pe un scaun, îmbrăcat, și îți punem casca pe cap.",
        "Stai liniștit câteva minute cu ochii închiși, apoi câteva minute cu ochii deschiși.",
        "Aparatul înregistrează activitatea creierului și construiește harta.",
        "Specialistul îți explică harta pe loc, pe limba ta.",
      ],
      feel: "Simți casca pe cap, ca o căciulă puțin strânsă. Atât. Nu doare, nu furnică și nu face zgomot.",
      duration: "Cam 30 de minute",
      model: "Casca iMediSync [modelul exact, de completat]",
      videoTitle: "Cum funcționează casca BrainMap",
      serviceLink: "Totul despre BrainMap",
    },
    neurofeedback: {
      name: "Neurofeedback",
      kind: "Antrenament",
      tagline: "Creierul își vede propria activitate pe ecran și învață, ședință cu ședință, un ritm mai stabil.",
      intro:
        "Senzorii citesc activitatea creierului în timp real. Când creierul intră în ritmul urmărit, primești un semnal pe loc: imaginea se luminează sau sunetul devine mai clar. Creierul învață din aceste semnale, cam cum învață corpul un exercițiu repetat.",
      steps: [
        "Pornim de la harta ta BrainMap, ca să știm ce antrenăm.",
        "Îți punem câțiva senzori pe cap. Ei doar citesc, nu trimit nimic.",
        "Te uiți la un film sau asculți un sunet care se schimbă după activitatea creierului tău.",
        "La final notăm ce s-a schimbat față de ședința trecută.",
      ],
      feel: "Nimic deosebit. Stai relaxat pe scaun și urmărești ecranul. Unii simt la final o stare de calm sau o oboseală plăcută.",
      duration: "30–45 de minute",
      model: "[Aparatul de neurofeedback, de completat]",
      videoTitle: "Cum funcționează neurofeedback-ul",
      serviceLink: "Totul despre neurofeedback",
    },
    tavns: {
      name: "taVNS",
      kind: "Stimulare blândă",
      tagline: "Un aparat mic, legat de un electrod care se prinde pe ureche, ca un clips.",
      intro:
        "Pe sub pielea urechii trece o ramură a nervului vag, nervul care ajută corpul să se liniștească. Aparatul trimite acolo impulsuri electrice foarte slabe, printr-un electrod pus pe piele. Nu înțeapă și nu îți intră nimic în corp.",
      steps: [
        "Stai pe un fotoliu, îmbrăcat.",
        "Prindem electrodul pe ureche.",
        "Pornim aparatul și reglăm împreună intensitatea, până ți se pare confortabilă.",
        "Stai relaxat cât durează ședința, apoi îți vezi de zi.",
      ],
      feel: "O furnicătură ușoară pe ureche sau chiar nimic. Mulți închid ochii sau ascultă muzică.",
      duration: "Cam 20–30 de minute",
      model: "[Aparatul taVNS, de completat]",
      videoTitle: "Cum funcționează aparatul taVNS",
      serviceLink: "Totul despre taVNS",
    },
    tpbm: {
      name: "tPBM",
      kind: "Lumină",
      tagline: "O cască ușoară care emite lumină din spectrul infraroșu apropiat.",
      intro:
        "Pe interiorul căștii sunt surse mici de lumină infraroșie. Lumina trece prin piele și prin os până la suprafața creierului. Nu folosește radiații de tipul celor de la radiografie.",
      steps: [
        "Ne spui ce medicamente iei. Unele fac pielea mai sensibilă la lumină.",
        "Stai pe un fotoliu, îmbrăcat, și îți punem casca pe cap.",
        "Pornim de pe tabletă programul stabilit pentru tine.",
        "La final scoatem casca și te întorci la ce aveai de făcut.",
      ],
      feel: "O căldură ușoară sau nimic. E liniște și nu doare.",
      duration: "Cam 20 de minute",
      model: "Casca iMediSync [modelul exact, de completat]",
      videoTitle: "Cum funcționează casca tPBM",
      serviceLink: "Totul despre tPBM",
    },
    ces: {
      name: "CES",
      kind: "Stimulare blândă",
      tagline: "Un aparat mic, cu două clipsuri care se prind de lobii urechilor.",
      intro:
        "Aparatul trimite un curent foarte slab, de ordinul microamperilor, prin cele două clipsuri. E atât de slab încât cei mai mulți nu îl simt deloc. Metoda se folosește de zeci de ani ca sprijin pentru relaxare și somn.",
      steps: [
        "Stai pe un fotoliu, îmbrăcat.",
        "Prindem câte un clips de fiecare lob al urechii.",
        "Reglăm intensitatea împreună cu tine.",
        "Stai relaxat. Dacă ți se face somn, mai rămâi câteva minute înainte să pleci.",
      ],
      feel: "Cei mai mulți nu simt nimic sau doar o furnicătură ușoară. Unii se relaxează atât de tare încât le vine somn.",
      duration: "Cam 20–40 de minute",
      model: "[Aparatul CES, de completat]",
      videoTitle: "Cum funcționează aparatul CES",
      serviceLink: "Totul despre CES",
    },
    emsella: {
      name: "EmSella",
      kind: "Planșeu pelvin",
      tagline: "Un scaun care antrenează mușchii planșeului pelvin, în timp ce tu stai îmbrăcat.",
      intro:
        "În șezutul scaunului e o bobină care creează un câmp electromagnetic. Câmpul ajunge la mușchii planșeului pelvin și îi face să se contracte puternic, iar și iar, inclusiv fibrele de adâncime, pe care nu le poți lucra singur.",
      steps: [
        "Te așezi pe scaun, îmbrăcat.",
        "Specialistul pornește programul și reglează intensitatea de pe consolă.",
        "Simți cum mușchii se contractă și se relaxează, în ritmul aparatului.",
        "După 28 de minute te ridici și îți continui ziua.",
      ],
      feel: "Furnicături și contracții puternice, dar nedureroase, în zona pelvisului. Intensitatea se reglează după cum te simți.",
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
