/**
 * `/brainmap` — the general BrainMap page, rebuilt from the client's HTML
 * (Dec 2026, "BrainMap-Landing-Page.html"): copy word for word, except the
 * price (prices appear only on "Servicii & Prețuri" and NeuroFit — client,
 * same week). The eight condition LPs (`/lp/<slug>`) keep their own template.
 */
export interface BrainmapPage {
  seo: { title: string; description: string };
  headerCta: string;
  cta: string;
  hero: { tag: string; title: string; sub: string; micro: string; chips: string[] };
  vsl: { tag: string; title: string; sub: string; playerTitle: string; note: string };
  what: { tag: string; title: string; intro: string; cards: Array<{ title: string; text: string }> };
  why: {
    tag: string;
    title: string;
    text: string;
    quote: string;
    organsLabel: string;
    organs: Array<{ name: string; status: string; seen: boolean }>;
  };
  gains: {
    tag: string;
    title: string;
    items: Array<{ icon: "pin" | "link" | "compass" | "choice"; title: string; text: string }>;
    everyone: { title: string; ages: string[]; text: string };
  };
  how: {
    tag: string;
    title: string;
    sub: string;
    photoAlt: string;
    steps: Array<{ pill: string; title: string; text: string }>;
    calm: string;
  };
  offer: {
    tag: string;
    title: string;
    items: Array<{ title: string; text: string }>;
    totalSmall: string;
    totalLabel: string;
    deduction: string;
    priceLink: string;
    risk: Array<{ title: string; text: string }>;
    note: string;
  };
  proof: {
    tag: string;
    title: string;
    sub: string;
    reviews: string;
    caption: string;
    playLabel: string;
    prev: string;
    next: string;
    dot: string;
    dotsLabel: string;
  };
  faq: { tag: string; title: string; items: Array<{ q: string; a: string }> };
  book: {
    tag: string;
    title: string;
    sub: string;
    flow: string[];
  };
  form: {
    forWhomLabel: string;
    forWhom: string[];
    nameLabel: string;
    ageLabel: string;
    phoneLabel: string;
    emailLabel: string;
    interestLabel: string;
    interest: string[];
    messageLabel: string;
    optional: string;
    note: string;
    consentBefore: string;
    consentLink: string;
    errConsent: string;
    submit: string;
    submitting: string;
    foot: string;
    errForWhom: string;
    errName: string;
    errAge: string;
    successTitle: string;
    successText: string;
  };
  sticky: { label: string; sub: string };
  nav: { title: string; video: string; how: string; results: string; faq: string; book: string };
  legal: string;
}
