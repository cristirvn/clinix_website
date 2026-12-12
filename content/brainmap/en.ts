import type { BrainmapPage } from "./types";

// English mirror of the client's Romanian page (Dec 2026).
export const BRAINMAP_EN: BrainmapPage = {
  seo: {
    title: "BrainMap: see, in 30 minutes, how your brain works — Emmanuel CliniX",
    description:
      "BrainMap is a qEEG scan that turns your brain’s activity into a map you can understand. For adults and children from age 4. No needles, no radiation, interpreted in the same visit.",
  },
  headerCta: "Book now",
  cta: "Book a BrainMap →",
  hero: {
    tag: "BrainMap · qEEG assessment",
    title: "See, in 30 minutes, how your brain works",
    sub: "BrainMap turns your brain’s activity into a map you can understand. For adults and children from age 4, interpreted in the same visit.",
    micro: "Fill in a short form and we’ll call you.",
    chips: ["A 30-minute scan", "No radiation, no needles", "Interpreted in the same visit", "From age 4, no referral needed"],
  },
  vsl: {
    tag: "Start here",
    title: "BrainMap, explained from scratch",
    sub: "What we measure, what a real map looks like and what you do with it afterwards. Watch before you decide.",
    playerTitle: "BrainMap, explained from scratch",
    note: "Scan, interpretation, consultation and report",
  },
  what: {
    tag: "What it is",
    title: "What a BrainMap really is",
    intro:
      "Your brain produces electrical activity every second — when you speak, when you think and even when you sleep. BrainMap, also called qEEG, reads it through sensors placed on your head and turns it into a map.",
    cards: [
      {
        title: "What it reads",
        text: "Your brain’s electrical activity, as it is right now. The sensors only listen, like a microphone. They send nothing into your body.",
      },
      {
        title: "What it shows",
        text: "The areas working too hard, the areas working too slowly, and how that links to the way you feel day to day.",
      },
      {
        title: "What it isn’t",
        text: "BrainMap doesn’t look for lesions and doesn’t give a diagnosis. An MRI shows how the brain is built. BrainMap shows how it works, second by second.",
      },
    ],
  },
  why: {
    tag: "Why it matters",
    title: "You check your heart and your blood, but almost never your brain",
    text: "Your sleep, energy, focus, memory, the way you react to stress and your mood all depend on your brain. And yet nobody has ever shown you, concretely, how it works.",
    quote: "It’s hard to improve something you’ve never seen.",
    organsLabel: "What you usually check",
    organs: [
      { name: "Your heart", status: "Checked", seen: true },
      { name: "Blood tests", status: "Checked", seen: true },
      { name: "Blood pressure", status: "Checked", seen: true },
      { name: "Your eyesight", status: "Checked", seen: true },
      { name: "Your brain", status: "Never seen", seen: false },
    ],
  },
  gains: {
    tag: "How it helps",
    title: "What you gain from a BrainMap",
    items: [
      { icon: "pin", title: "You find out where you are now", text: "You see what works well in your brain and what deserves attention. You start from data about you." },
      {
        icon: "link",
        title: "You understand why you feel what you feel",
        text: "The map links your brain’s activity to the way you sleep, concentrate and react.",
      },
      {
        icon: "compass",
        title: "You know where to start",
        text: "You get recommendations made for you, which you can put into practice yourself, at home, at no extra cost.",
      },
      {
        icon: "choice",
        title: "You choose what comes next, informed",
        text: "If you want to go further, any programme starts from your map. If not, the map is yours to keep.",
      },
    ],
    everyone: {
      title: "For anyone who wants to see what is happening in their brain",
      ages: ["Children from age 4", "Teenagers", "Adults", "Older adults"],
      text: "Some come to keep their brain in shape. Others because something no longer works as it used to. Others just to know where they stand. The map shows them all the same thing: how their brain works right now.",
    },
  },
  how: {
    tag: "How it goes",
    title: "First we measure, and only then do we recommend",
    sub: "The visit takes about an hour. Afterwards you carry on with your day exactly as planned.",
    photoAlt: "The BrainMap explained on a laptop, the patient wearing the iMediSync headset",
    steps: [
      {
        pill: "30 min",
        title: "The scan",
        text: "We place a cap with sensors on your head. You sit in a chair, fully clothed, first with your eyes closed, then open.",
      },
      {
        pill: "On screen",
        title: "The map of your brain’s activity",
        text: "You see which areas work too hard, which work too slowly and how that links to what you feel day to day. We talk about your brain, not about general cases.",
      },
      {
        pill: "Same day",
        title: "Interpretation and consultation",
        text: "We explain the map in plain words, with no medical jargon, followed by the psychological consultation. You leave knowing where you stand and what your options are.",
      },
    ],
    calm: "Nothing goes into your body and you take no medication. No radiation, no needles, and it doesn’t hurt.",
  },
  offer: {
    tag: "What you get",
    title: "Everything you get, in a single visit",
    items: [
      { title: "The BrainMap scan", text: "About 30 minutes. You stay fully clothed." },
      { title: "Interpretation of your map, on the spot", text: "In plain words, with no medical jargon." },
      { title: "Psychological consultation", text: "In the same visit. No need to come back for it." },
      { title: "Your report as a PDF", text: "The full interpretation and recommendations for you, by email or on WhatsApp." },
    ],
    totalSmall: "Everything above",
    totalLabel: "The complete BrainMap assessment",
    deduction: "If you choose to continue with a programme with us, we deduct the full amount from it.",
    priceLink: "See the price at your clinic",
    risk: [
      { title: "The map and the report are yours", text: "Whatever you decide after the visit, you keep them." },
      { title: "We talk before you pay", text: "If we see we can’t help you, we tell you on the phone, before you come to the clinic." },
      { title: "The decision is yours", text: "After the interpretation we tell you what your options are. No obligation at all." },
    ],
    note: "Fill in a short form and we’ll call you.",
  },
  proof: {
    tag: "Results",
    title: "You don’t have to take our word for it",
    sub: "Listen to the people who have already been through BrainMap.",
    reviews: "100+ reviews on Google",
    caption: "Full testimonial",
    playLabel: "Play the testimonial",
    prev: "Previous testimonial",
    next: "Next testimonial",
    dot: "Testimonial",
    dotsLabel: "Browse the testimonials",
  },
  faq: {
    tag: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        q: "Do I need to have a problem to come?",
        a: "No. Many people come just to know where they stand or to keep their brain in shape. The map shows how your brain works now, whatever your reason.",
      },
      {
        q: "From what age can you have a BrainMap?",
        a: "From age 4. For a child, you fill in the form and tell us on the phone everything we need to know.",
      },
      {
        q: "Is it the same as an MRI?",
        a: "An MRI shows how the brain is built; BrainMap shows how it works, second by second. It doesn’t look for lesions and doesn’t give a diagnosis. It shows the patterns behind the things you feel.",
      },
      {
        q: "Does it hurt? Is it safe?",
        a: "It doesn’t hurt. The sensors only read the brain’s activity. Nothing goes into your body, there is no radiation, no needles and you take no medication.",
      },
      { q: "Do I need a GP referral?", a: "No. You can book directly." },
      {
        q: "I take medication. Should I stop it beforehand?",
        a: "Don’t stop anything on your own. Talk first to the doctor who prescribed it. Tell us on the phone what you take, so we can take it into account when we read the map.",
      },
      {
        q: "What happens after the scan?",
        a: "We look at the map together and tell you what your options are. You decide whether to go further, with no obligation. If you choose a programme with us, the BrainMap amount is deducted from it in full.",
      },
      {
        q: "What can you promise me?",
        a: "That you leave knowing clearly where you stand and what comes next. The rest is built over time, so we don’t promise results after a single visit.",
      },
      {
        q: "How long is the wait for an appointment?",
        a: "It depends on availability. We call you as soon as we can and find a time that suits you.",
      },
      { q: "What happens to my data?", a: "It stays confidential. We use it only for the assessment and don’t give it to anyone." },
    ],
  },
  book: {
    tag: "Booking",
    title: "See what is happening in your brain",
    sub: "Leave us a few details and we’ll call you as soon as we can to find a time that suits you.",
    flow: ["You fill in the form", "We call and agree the time", "You spend an hour at the clinic", "You leave with your map and report"],
  },
  form: {
    forWhomLabel: "Who is the appointment for?",
    forWhom: ["For me", "For my child", "For someone else in my family"],
    nameLabel: "Your name",
    ageLabel: "Age of the person being assessed",
    phoneLabel: "Phone",
    emailLabel: "Email",
    interestLabel: "What would you like to find out?",
    interest: ["How the brain works, in general", "Sleep and energy", "Stress and mood", "Focus and memory", "Something else"],
    messageLabel: "Anything you’d like to tell us before we call?",
    optional: "(optional)",
    note: "A BrainMap includes the scan, the on-the-spot interpretation, the psychological consultation and the PDF report.",
    consentBefore: "I agree to be contacted about my request and to my data being processed in line with the ",
    consentLink: "privacy policy",
    errConsent: "Tick the box so you can send the request.",
    submit: "Send my request →",
    submitting: "Sending…",
    foot: "You pay nothing now. Your details stay confidential.",
    errForWhom: "Choose who the appointment is for.",
    errName: "Please write your name.",
    errAge: "Write the age of the person being assessed (from 4).",
    successTitle: "We’ve received your request",
    successText: "We’ll call you as soon as we can to agree the time together.",
  },
  sticky: { label: "BrainMap", sub: "Scan, interpretation, consultation and report" },
  nav: { title: "Page", video: "Video", how: "How it goes", results: "Results", faq: "FAQ", book: "Book now" },
  legal:
    "BrainMap is an initial assessment tool and does not constitute a medical diagnosis. Results may vary. For severe symptoms, we recommend seeing a medical specialist.",
};
