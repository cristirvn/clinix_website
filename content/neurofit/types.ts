/**
 * NeuroFit page copy (`/neurofit`) — one object per language (`ro.ts`, `en.ts`).
 * Brief (Dec 2026): a brain wellness & longevity programme, "a gym for the
 * brain": a monthly membership of credits (4 / 6 / 8), starting from a
 * BrainMap. Visitors APPLY (a 3-step form in a dialog); every "Aplică"
 * button opens it. NeuroFit is the one place outside "Servicii & Prețuri"
 * that shows prices. In titles, `*…*` marks the part shown in gold.
 */

/** Which plan a card's button preselects in the form (question 6). */
export type PlanId = "8" | "6" | "4";

export interface NeuroFitPlan {
  id: PlanId;
  name: string;
  credits: string;
  rhythm: string;
  price: string;
  perTherapy: string;
  text: string;
  recommended?: boolean;
}

export interface ChoiceQuestion {
  label: string;
  options: string[];
  /** Index of the "Altceva" option that opens a short text field (mandatory once ticked). */
  otherIndex?: number;
}

export interface NeuroFitApplyCopy {
  title: string;
  subtitle: string;
  /** "Pasul {n} din {total}". */
  progress: string;
  steps: [string, string, string];
  /** Step 1. */
  change: ChoiceQuestion & { hint: string };
  duration: ChoiceQuestion;
  tried: ChoiceQuestion;
  occupation: ChoiceQuestion;
  age: ChoiceQuestion;
  /** Step 2. Options in the order of `planOrder`, then "not sure yet". */
  rhythm: ChoiceQuestion;
  /** Which `rhythm` option each plan card preselects. */
  planOption: Record<PlanId, number>;
  start: ChoiceQuestion;
  travel: ChoiceQuestion;
  treatment: ChoiceQuestion;
  /** Step 3. */
  contactTitle: string;
  callTime: ChoiceQuestion;
  reason: { label: string; placeholder: string };
  otherPlaceholder: string;
  optional: string;
  chooseOne: string;
  chooseAtLeastOne: string;
  writeOther: string;
  back: string;
  next: string;
  submit: string;
  close: string;
  successTitle: string;
  successText: string;
  successClose: string;
}

export interface NeuroFitContent {
  seo: { title: string; description: string };
  /** NeuroFit's own header. Anchor links go to sections on this page. */
  nav: { label: string; items: Array<{ label: string; href: string }>; cta: string };
  hero: {
    eyebrow: string;
    title: string;
    sub: string;
    videoTitle: string;
    cta: string;
  };
  plans: {
    eyebrow: string;
    title: string;
    lead: string;
    credit: {
      badge: string;
      title: string;
      text: string;
      optionsLabel: string;
      options: Array<{ name: string; detail: string }>;
    };
    recommended: string;
    creditsUnit: string;
    perMonth: string;
    items: NeuroFitPlan[];
    apply: string;
    commitment: { eyebrow: string; title: string; text: string; cta: string };
    note: string;
  };
  how: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: Array<{ title: string; tag: string; tagTone: "us" | "together" | "you"; text: string }>;
    cta: string;
    note: string;
  };
  clinic: { eyebrow: string; title: string; text: string; chips: string[]; cta: string };
  reviews: { eyebrow: string; title: string; ratingLabel: string; source: string };
  /** `a: null` = the clinic has not decided the answer yet; the question stays hidden until then. */
  faq: { eyebrow: string; title: string; items: Array<{ q: string; a: string | null }> };
  final: { eyebrow: string; title: string; text: string; cta: string };
  apply: NeuroFitApplyCopy;
  footer: { line: string; disclaimer: string; back: string };
}
