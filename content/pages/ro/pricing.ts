import type { CtaBandContent, FaqEntry, PageHeroContent, PageLink, PageSeo } from "@/content/pages/blocks";
import type { LocationId } from "@/lib/locations";

export interface PriceItem {
  name: string;
  description: string;
  /** Anchor price; null → "la cerere" / "on request". */
  price: string | null;
  unit: string;
  options?: Array<{ label: string; price: string }>;
  link?: PageLink;
}

/** One clinic's prices (`/<loc>/tarife`). */
export interface LocationPricing {
  seoDescription: string;
  /** BrainMap: the big price and the line under it. */
  featured: { price: string; unit: string };
  items: PriceItem[];
  /** Fills `{price}` in the first FAQ answer: "2.000 de lei". */
  faqPrice: string;
}

/**
 * `/<loc>/tarife` — one featured offer (BrainMap) + a short list with a price
 * per session, per clinic (`byLocation`). Prices appear ONLY here and on
 * NeuroFit (client, Dec 2026).
 */
export interface PricingContent {
  seo: PageSeo;
  hero: PageHeroContent;
  featured: {
    badge: string;
    name: string;
    includesTitle: string;
    includes: string[];
    deduction: string;
    cta: PageLink;
  };
  list: {
    eyebrow: string;
    title: string;
    /** Shown instead of a price while `price` is null. */
    onRequest: string;
  };
  byLocation: Record<LocationId, LocationPricing>;
  faq: {
    eyebrow: string;
    title: string;
    /** The first answer may contain `{price}` (the clinic's BrainMap price). */
    items: FaqEntry[];
  };
  cta: CtaBandContent;
  /** `/tarife` without a location: "pick a clinic". */
  chooser: { title: string; lead: string };
}

const SESSION = "/ ședință";

export const pricing: PricingContent = {
  seo: {
    title: "Servicii & Prețuri",
    description: "Prețurile Emmanuel CliniX: BrainMap, protocolul personalizat cu aparatura clinicii, psihoterapie, psihiatrie, consult psihologic și EmSella.",
  },
  hero: {
    eyebrow: "Tarife",
    title: "Prețuri clare, fără surprize",
    lead: "Începi cu o singură evaluare, iar pentru tot ce urmează știi dinainte cât costă fiecare ședință.",
  },
  featured: {
    badge: "Primul pas",
    name: "BrainMap",
    includesTitle: "Ce intră în această vizită",
    includes: [
      "Scanarea BrainMap, de aproximativ 30 de minute",
      "Interpretarea hărții, pe loc",
      "Consult psihologic, în aceeași vizită",
      "PDF pe mail sau pe WhatsApp, cu interpretarea și recomandările tale",
    ],
    deduction: "Dacă mergi mai departe cu noi, îți scădem integral suma din program.",
    cta: { label: "Programează BrainMap →", href: "/brainmap" },
  },
  list: {
    eyebrow: "Ședințe",
    title: "Preț pe ședință",
    onRequest: "la cerere",
  },
  byLocation: {
    bucuresti: {
      seoDescription:
        "Prețurile Emmanuel CliniX din București: BrainMap 2.000 lei, protocol personalizat cu 5 aparate, psihoterapie, psihiatrie și consult psihologic 500 lei / ședință, EmSella de la 250 lei.",
      featured: { price: "2.000 lei", unit: "O vizită de aproximativ o oră, în București" },
      faqPrice: "2.000 de lei",
      items: [
        {
          name: "Protocol personalizat cu 5 aparate",
          description:
            "Toate aparatele din clinică (taVNS, tPBM, CES și neurofeedback), într-un protocol făcut pe baza BrainMap-ului tău. Nu include EmSella.",
          price: "500 lei",
          unit: SESSION,
          link: { label: "Vezi aparatele →", href: "/aparatura" },
        },
        {
          name: "Ședință de psihoterapie",
          description: "Discuții regulate cu un psihoterapeut, confidențial, în ritmul tău.",
          price: "500 lei",
          unit: SESSION,
          link: { label: "Despre psihoterapie →", href: "/servicii/psihoterapie" },
        },
        {
          name: "Ședință de psihiatrie",
          description: "Consult cu un medic specialist psihiatru.",
          price: "500 lei",
          unit: SESSION,
          link: { label: "Despre psihiatrie →", href: "/servicii/psihiatrie" },
        },
        {
          name: "Consult psihologic",
          description: "E inclus în BrainMap. Îl poți face și separat, ca ședință de sine stătătoare.",
          price: "500 lei",
          unit: SESSION,
        },
        {
          name: "EmSella",
          description: "O ședință durează 28 de minute și rămâi îmbrăcat. Recomandăm cel puțin 10 ședințe.",
          price: "250 lei",
          unit: SESSION,
          options: [
            { label: "Pachet 5 ședințe", price: "1.150 lei" },
            { label: "Pachet 10 ședințe", price: "2.000 lei" },
          ],
          link: { label: "Despre EmSella →", href: "/lp/emsella" },
        },
      ],
    },
    londra: {
      seoDescription:
        "Prețurile Emmanuel CliniX din Londra: BrainMap £700; protocol personalizat cu 5 aparate, psihoterapie, psihiatrie și consult psihologic £150 / ședință.",
      featured: { price: "£700", unit: "O vizită de aproximativ o oră, în Londra" },
      faqPrice: "£700",
      items: [
        {
          name: "Protocol personalizat cu 5 aparate",
          description:
            "Toate aparatele din clinică (taVNS, tPBM, CES și neurofeedback), într-un protocol făcut pe baza BrainMap-ului tău. Nu include EmSella.",
          price: "£150",
          unit: SESSION,
          link: { label: "Vezi aparatele →", href: "/aparatura" },
        },
        {
          name: "Ședință de psihoterapie",
          description: "Discuții regulate cu un psihoterapeut, confidențial, în ritmul tău.",
          price: "£150",
          unit: SESSION,
          link: { label: "Despre psihoterapie →", href: "/servicii/psihoterapie" },
        },
        {
          name: "Ședință de psihiatrie",
          description: "Consult cu un medic specialist psihiatru.",
          price: "£150",
          unit: SESSION,
          link: { label: "Despre psihiatrie →", href: "/servicii/psihiatrie" },
        },
        {
          name: "Consult psihologic",
          description: "E inclus în BrainMap. Îl poți face și separat, ca ședință de sine stătătoare.",
          price: "£150",
          unit: SESSION,
        },
      ],
    },
  },
  faq: {
    eyebrow: "Întrebări despre preț",
    title: "Pe scurt",
    items: [
      {
        q: "Ce include BrainMap?",
        a: "Evaluarea costă {price}. Intră scanarea, interpretarea pe loc, consultul psihologic și PDF-ul cu recomandări. Dacă mergi mai departe cu noi, îți scădem integral suma din program.",
      },
      {
        q: "Sunt obligat să continui după BrainMap?",
        a: "Nu. Ne uităm împreună pe hartă și îți spunem ce opțiuni ai. Hotărăști tu, iar harta și PDF-ul rămân ale tale orice ai alege.",
      },
      {
        q: "Trebuie să iau un pachet din prima?",
        a: "Nu. Poți începe cu o singură ședință.",
      },
      {
        q: "Am nevoie de trimitere de la medicul de familie?",
        a: "Nu. Te poți programa direct.",
      },
    ],
  },
  cta: {
    title: "Primul pas îți ia o oră",
    text: "Vezi harta creierului tău, afli ce înseamnă și apoi decizi ce urmează.",
    primary: { label: "Programează BrainMap →", href: "/brainmap" },
    secondary: { label: "Sau fă un test gratuit", href: "/chestionare" },
  },
  chooser: {
    title: "Servicii & Prețuri",
    lead: "Prețurile diferă de la o clinică la alta. Alege clinica și vezi lista ei.",
  },
};
