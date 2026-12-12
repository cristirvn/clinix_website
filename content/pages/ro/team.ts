import type { CtaBandContent, PageHeroContent, PageLink, PageSeo } from "@/content/pages/blocks";
import type { TeamMemberId, TeamProfileId } from "@/content/team";

/** `/echipa` — team grid + "how we work together". */
export interface TeamMemberCopy {
  id: TeamMemberId;
  name: string;
  role: string;
  /** Short text under the name; may be empty (a new colleague, until the clinic writes it). */
  bio: string;
  /** Areas of work, shown as small tags under the bio. */
  focus?: string[];
}

export interface TeamProfileCopy {
  /** Used in "Despre {firstName}". */
  firstName: string;
  seo: PageSeo;
  /** The page's description until the clinic writes its own in /admin. */
  about: string[];
  cta: PageLink;
}

/** `/<loc>/echipa` — team grid + "how we work together"; `/echipa/<id>` — a member's own page. */
export interface TeamContent {
  seo: PageSeo;
  hero: PageHeroContent;
  members: {
    eyebrow: string;
    title: string;
    /** "Clinica din {city}" — under the title on a location's team page. */
    locationLead: string;
    /** Label on the photo frame while there is no photo. */
    photoPlaceholder: string;
    /** Screen-reader label for a member's focus tags. */
    focusLabel: string;
    /** Link label under a member who has their own page. */
    more: string;
    /** Every member; who shows at which clinic: `content/team.ts`. */
    items: TeamMemberCopy[];
  };
  together: {
    eyebrow: string;
    title: string;
    points: Array<{ title: string; text: string }>;
  };
  cta: CtaBandContent;
  /** `/echipa` without a location: "pick a clinic". */
  chooser: { title: string; lead: string };
  /** `/echipa/<id>`. */
  profile: {
    back: string;
    videoTitle: string;
    aboutTitle: string;
    focusTitle: string;
    items: Record<TeamProfileId, TeamProfileCopy>;
  };
}

export const team: TeamContent = {
  seo: {
    title: "Echipă",
    description:
      "Echipa Emmanuel CliniX: oamenii care îți fac scanarea BrainMap, îți explică harta și te însoțesc în ședințele tale.",
  },
  hero: {
    eyebrow: "Echipă",
    title: "Oamenii care îți citesc harta",
    lead: "Suntem o echipă mică și lucrăm împreună pe fiecare caz.",
    primary: { label: "Programează BrainMap →", href: "/brainmap" },
  },
  members: {
    eyebrow: "Cine suntem",
    title: "Echipa noastră",
    locationLead: "Clinica din {city}",
    photoPlaceholder: "Fotografie în curând",
    focusLabel: "Arii de lucru",
    more: "Citește mai mult →",
    items: [
      {
        id: "cristian-cotorceanu",
        name: "Cristian Florin Cotorceanu",
        role: "Fondator · Specialist qEEG, neurofeedback și neuromodulație",
        bio: "A înființat Emmanuel CliniX pornind de la o experiență personală. Lucrează cu BrainMap și neurofeedback și se ocupă de longevitate și biohacking.",
        focus: ["Neurofeedback & BrainMap", "Longevity & biohacking", "Nutriție integrativă", "Optimizare cognitivă"],
      },
      {
        id: "patricia-cihodaru",
        name: "Patricia Cihodaru",
        role: "Psiholog și psihoterapeut",
        bio: "Face psihoterapie de peste 20 de ani, cu adulți, adolescenți și copii. Combină metode experiențiale, cognitiv-comportamentale și transpersonale, în funcție de om.",
        focus: ["Psihoterapie experiențială", "Terapie cognitiv-comportamentală (CBT)", "Psihoterapie transpersonală", "Inteligență emoțională"],
      },
      {
        id: "cristian-petrescu",
        name: "Dr. Cristian Petrescu",
        role: "Medic specialist psihiatrie",
        bio: "Medic psihiatru cu experiență clinică și activitate academică. Pe lângă diagnostic, se uită și la viața ta emoțională, la relații și la felul în care te descurci zi de zi.",
        focus: ["Psihiatrie clinică", "Evaluare și diagnostic", "Reglare emoțională", "Echilibru funcțional"],
      },
      {
        id: "tatiana-dogaru",
        name: "Tatiana Dogaru",
        role: "Psiholog",
        bio: "A absolvit Psihologia, are un master în Criminalistică și pregătire în psihologie judiciară. Lucrează ca terapeut de neurofeedback și analizează atent comportamentul uman.",
        focus: ["Neurofeedback", "Psihologie judiciară", "Evaluare și analiză comportamentală", "Dezvoltare personală"],
      },
      {
        // TODO(owner): Marcela's full name, role and text (her photo goes in /admin → Toate fotografiile → Echipa).
        id: "marcela",
        name: "Marcela",
        role: "Psiholog",
        bio: "",
      },
      {
        id: "aniela-sircu",
        name: "Aniela Sîrcu",
        role: "Psiholog",
        bio: "S-a format în psihoterapie cognitiv-comportamentală, de cuplu și familie și în sexologie. Lucrează de 20 de ani cu adolescenți, adulți și cupluri.",
        focus: ["Psihoterapie cognitiv-comportamentală", "Psihoterapie de cuplu și familie", "Sexologie", "Dezvoltare personală"],
      },
    ],
  },
  together: {
    eyebrow: "Cum lucrăm împreună",
    title: "O singură hartă, o singură echipă",
    points: [
      {
        title: "Toți pornim de la harta ta",
        text: "Toată echipa lucrează pe aceeași hartă, așa că nu trebuie să povestești totul de la capăt fiecărui specialist.",
      },
      {
        title: "Ne uităm împreună la progres",
        text: "La fiecare hartă de control discutăm ce s-a schimbat și ajustăm planul.",
      },
      {
        title: "Îți spunem sincer",
        text: "Dacă o metodă nu ți se potrivește, îți spunem de la început.",
      },
    ],
  },
  cta: {
    title: "Cunoaște-ne la prima vizită",
    text: "O oră în clinică și un PDF cu recomandările tale, pe care îl primești în aceeași zi.",
    primary: { label: "Programează BrainMap →", href: "/brainmap" },
    secondary: { label: "Sau fă un test gratuit", href: "/chestionare" },
  },
  chooser: {
    title: "Echipa noastră",
    lead: "Alege clinica și vezi oamenii care lucrează acolo.",
  },
  profile: {
    back: "Toată echipa",
    videoTitle: "Video cu {name}",
    aboutTitle: "Despre {name}",
    focusTitle: "Arii de lucru",
    items: {
      "cristian-cotorceanu": {
        firstName: "Cristian",
        seo: {
          title: "Cristian Florin Cotorceanu, fondator Emmanuel CliniX",
          description:
            "Cristian Florin Cotorceanu, fondatorul Emmanuel CliniX: specialist qEEG, neurofeedback și neuromodulație. Lucrează cu BrainMap și se ocupă de longevitate și biohacking.",
        },
        about: [
          "A înființat Emmanuel CliniX pornind de la o experiență personală. Lucrează cu BrainMap și neurofeedback și se ocupă de longevitate și biohacking.",
        ],
        cta: { label: "Programează BrainMap →", href: "/brainmap" },
      },
      "cristian-petrescu": {
        firstName: "Cristian",
        seo: {
          title: "Dr. Cristian Petrescu, medic specialist psihiatrie",
          description:
            "Dr. Cristian Petrescu, medic specialist psihiatrie la Emmanuel CliniX. Experiență clinică și activitate academică.",
        },
        about: [
          "Medic psihiatru cu experiență clinică și activitate academică. Pe lângă diagnostic, se uită și la viața ta emoțională, la relații și la felul în care te descurci zi de zi.",
        ],
        cta: { label: "Programează un consult →", href: "/contact#formular" },
      },
    },
  },
};
