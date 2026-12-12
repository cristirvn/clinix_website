import type { PricingContent } from "@/content/pages/ro/pricing";

const SESSION = "/ session";

export const pricing: PricingContent = {
  seo: {
    title: "Services & Pricing",
    description:
      "Emmanuel CliniX prices: BrainMap, the personalised protocol with the clinic’s equipment, psychotherapy, psychiatry, psychological consultation and EmSella.",
  },
  hero: {
    eyebrow: "Pricing",
    title: "Clear prices, no surprises",
    lead: "You start with a single assessment, and for everything after it you know in advance what each session costs.",
  },
  featured: {
    badge: "First step",
    name: "BrainMap",
    includesTitle: "What this visit includes",
    includes: [
      "The BrainMap scan, about 30 minutes",
      "Interpretation of your map, on the spot",
      "Psychological consultation, in the same visit",
      "A PDF by email or WhatsApp, with your interpretation and recommendations",
    ],
    deduction: "If you go further with us, we deduct the full amount from the programme.",
    cta: { label: "Book a BrainMap →", href: "/brainmap" },
  },
  list: {
    eyebrow: "Sessions",
    title: "Price per session",
    onRequest: "on request",
  },
  byLocation: {
    bucuresti: {
      seoDescription:
        "Emmanuel CliniX prices in Bucharest: BrainMap 2,000 RON; personalised 5-device protocol, psychotherapy, psychiatry and psychological consultation 500 RON per session; EmSella from 250 RON.",
      featured: { price: "2,000 RON", unit: "A visit of about an hour, in Bucharest" },
      faqPrice: "2,000 RON",
      items: [
        {
          name: "Personalised 5-device protocol",
          description:
            "All the clinic’s equipment (taVNS, tPBM, CES and neurofeedback) in one protocol built on your BrainMap. EmSella is not included.",
          price: "500 RON",
          unit: SESSION,
          link: { label: "See the equipment →", href: "/aparatura" },
        },
        {
          name: "Psychotherapy session",
          description: "Regular sessions with a psychotherapist, confidential, at your own pace.",
          price: "500 RON",
          unit: SESSION,
          link: { label: "About psychotherapy →", href: "/servicii/psihoterapie" },
        },
        {
          name: "Psychiatry session",
          description: "A consultation with a consultant psychiatrist.",
          price: "500 RON",
          unit: SESSION,
          link: { label: "About psychiatry →", href: "/servicii/psihiatrie" },
        },
        {
          name: "Psychological consultation",
          description: "It is included in BrainMap. You can also have it separately, as a session on its own.",
          price: "500 RON",
          unit: SESSION,
        },
        {
          name: "EmSella",
          description: "A session takes 28 minutes and you stay fully clothed. We recommend at least 10 sessions.",
          price: "250 RON",
          unit: SESSION,
          options: [
            { label: "5-session package", price: "1,150 RON" },
            { label: "10-session package", price: "2,000 RON" },
          ],
          link: { label: "About EmSella →", href: "/lp/emsella" },
        },
      ],
    },
    londra: {
      seoDescription:
        "Emmanuel CliniX prices in London: BrainMap £700; personalised 5-device protocol, psychotherapy, psychiatry and psychological consultation £150 per session.",
      featured: { price: "£700", unit: "A visit of about an hour, in London" },
      faqPrice: "£700",
      items: [
        {
          name: "Personalised 5-device protocol",
          description:
            "All the clinic’s equipment (taVNS, tPBM, CES and neurofeedback) in one protocol built on your BrainMap. EmSella is not included.",
          price: "£150",
          unit: SESSION,
          link: { label: "See the equipment →", href: "/aparatura" },
        },
        {
          name: "Psychotherapy session",
          description: "Regular sessions with a psychotherapist, confidential, at your own pace.",
          price: "£150",
          unit: SESSION,
          link: { label: "About psychotherapy →", href: "/servicii/psihoterapie" },
        },
        {
          name: "Psychiatry session",
          description: "A consultation with a consultant psychiatrist.",
          price: "£150",
          unit: SESSION,
          link: { label: "About psychiatry →", href: "/servicii/psihiatrie" },
        },
        {
          name: "Psychological consultation",
          description: "It is included in BrainMap. You can also have it separately, as a session on its own.",
          price: "£150",
          unit: SESSION,
        },
      ],
    },
  },
  faq: {
    eyebrow: "Questions about price",
    title: "In short",
    items: [
      {
        q: "What does BrainMap include?",
        a: "The assessment costs {price}. It includes the scan, the on-the-spot interpretation, the psychological consultation and the PDF with recommendations. If you go further with us, we deduct the full amount from the programme.",
      },
      {
        q: "Do I have to continue after BrainMap?",
        a: "No. We look at the map together and tell you what your options are. You decide, and the map and the PDF are yours to keep whatever you choose.",
      },
      {
        q: "Do I have to buy a package straight away?",
        a: "No. You can start with a single session.",
      },
      {
        q: "Do I need a GP referral?",
        a: "No. You can book directly.",
      },
    ],
  },
  cta: {
    title: "The first step takes you an hour",
    text: "You see the map of your brain, find out what it means and then decide what comes next.",
    primary: { label: "Book a BrainMap →", href: "/brainmap" },
    secondary: { label: "Or take a free test", href: "/chestionare" },
  },
  chooser: {
    title: "Services & Pricing",
    lead: "Prices differ from one clinic to another. Choose a clinic to see its list.",
  },
};
