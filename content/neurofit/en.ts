import type { NeuroFitContent } from "./types";

// English mirror of the client's Romanian copy (Dec 2026). Prices stay in lei (RON): NeuroFit runs in Bucharest.
export const NEUROFIT_EN: NeuroFitContent = {
  seo: {
    title: "NeuroFit — a gym for your brain, in Bucharest",
    description:
      "NeuroFit by Emmanuel CliniX: a brain wellness & longevity programme, like a gym for the brain. A monthly membership of credits, starting from a BrainMap assessment.",
  },
  nav: {
    label: "NeuroFit menu",
    items: [
      { label: "Plans", href: "#planuri" },
      { label: "How it works", href: "#cum-functioneaza" },
      { label: "Questions", href: "#intrebari" },
    ],
    cta: "Apply",
  },
  hero: {
    eyebrow: "Brain wellness in Bucharest",
    title: "Would you like a *more balanced brain?*",
    sub: "NeuroFit is a brain wellness & longevity programme. Just like a gym, but for your brain.",
    videoTitle: "Introducing NeuroFit",
    cta: "I want to sign up",
  },
  plans: {
    eyebrow: "The plans",
    title: "You choose the pace. *We build the rest.*",
    lead: "A monthly membership of credits. You use each credit on the therapy you need that day, and you can switch from one visit to the next.",
    credit: {
      badge: "1 = 1",
      title: "1 credit = 1 therapy",
      text: "You use each credit on one of two options, depending on what you need.",
      optionsLabel: "What one credit gets you",
      options: [
        { name: "Psychotherapy", detail: "one session" },
        { name: "The clinic’s equipment", detail: "one cycle of sessions on 5 devices" },
      ],
    },
    recommended: "Recommended to start",
    creditsUnit: "credits / month",
    perMonth: "/ month",
    items: [
      {
        id: "8",
        name: "Intensive",
        credits: "8",
        rhythm: "Twice a week",
        price: "3,500 RON",
        perTherapy: "≈ 438 RON / therapy",
        text: "For busy periods, when you need support often.",
      },
      {
        id: "6",
        name: "Balanced",
        credits: "6",
        rhythm: "Once or twice a week",
        price: "2,750 RON",
        perTherapy: "≈ 458 RON / therapy",
        text: "Often enough to keep the continuity, without rearranging your diary.",
        recommended: true,
      },
      {
        id: "4",
        name: "Steady",
        credits: "4",
        rhythm: "Once a week",
        price: "2,000 RON",
        perTherapy: "500 RON / therapy",
        text: "One fixed moment in the week, just for your mind.",
      },
    ],
    apply: "Apply",
    commitment: {
      eyebrow: "24- or 48-week commitment",
      title: "Committing for longer? You get more.",
      text: "A better price per therapy and benefits the monthly plan doesn’t have. We present them after your BrainMap assessment, together with your personalised plan.",
      cta: "Apply",
    },
    note: "A brain wellness programme. Have a diagnosis? Talk to a specialist first.",
  },
  how: {
    eyebrow: "How it works",
    title: "Once you join *NeuroFit.*",
    lead: "We start from your BrainMap assessment, build you a personalised plan, and you come when you have time. Here are the 5 steps, from your first assessment to your sessions.",
    steps: [
      {
        title: "The BrainMap assessment",
        tag: "We handle it",
        tagTone: "us",
        text: "We map your brain’s activity. That shows us which therapies suit you and what your brain needs.",
      },
      {
        title: "Your personalised plan",
        tag: "Together",
        tagTone: "together",
        text: "We go through the map together and you get a plan with our recommendations: which therapies, and how often.",
      },
      {
        title: "You choose your membership",
        tag: "You choose",
        tagTone: "you",
        text: "With the plan in front of you, you choose the experience you want and the number of credits per month: 4, 6 or 8.",
      },
      {
        title: "You come when it suits you",
        tag: "You choose",
        tagTone: "you",
        text: "You book a slot when you have time and come to the clinic. Each visit uses one credit from your membership.",
      },
      {
        title: "We keep track",
        tag: "We handle it",
        tagTone: "us",
        text: "You don’t have to count anything. We track your credits and always tell you how many you have left.",
      },
    ],
    cta: "Apply",
    note: "After you apply, we call you for a chat. If the programme suits you, we start with the BrainMap assessment.",
  },
  clinic: {
    eyebrow: "Emmanuel CliniX",
    title: "Want to know more about what we do at the clinic?",
    text: "NeuroFit is built by Emmanuel CliniX, our clinic in Bucharest and London. We work with non-invasive brain technologies, alongside psychotherapy and psychiatry.",
    chips: ["BrainMap", "Neurofeedback", "tPBM", "taVNS", "CES", "Psychotherapy", "Psychiatry"],
    cta: "See the equipment we use at the clinic",
  },
  reviews: {
    eyebrow: "Google reviews · Emmanuel CliniX",
    title: "People recommend us",
    ratingLabel: "reviews on Google",
    source: "Google review",
  },
  faq: {
    eyebrow: "Questions",
    title: "What you might want to know first",
    items: [
      {
        q: "What is NeuroFit?",
        a: "A brain wellness programme created by Emmanuel CliniX for people with a demanding pace of life. We start from a BrainMap assessment of your brain, build you a personalised plan, and then you come to the clinic for therapies, at the pace that suits you.",
      },
      {
        q: "Is it a medical programme?",
        a: "No. NeuroFit is a brain wellness programme, not a medical treatment. If you have a diagnosis or are having treatment, talk to a specialist first. Our team can point you in the right direction.",
      },
      {
        q: "Is it safe? Does it hurt?",
        a: "All the therapies are non-invasive: no needles, no medication, no procedures. It doesn’t hurt. With some devices you may feel, at most, a slight tingling. Before you start, we do a safety check to make sure the programme suits you.",
      },
      {
        q: "Why do I have to apply?",
        a: "Because we work with a limited number of people and want each of them to get results. We talk to you first to see whether the programme suits you and whether we can offer it at the level we have set ourselves.",
      },
      {
        q: "What happens after I apply?",
        a: "We call you for a chat about you and what you want. If the programme suits you, we book your BrainMap assessment.",
      },
      {
        q: "What is the BrainMap assessment, and why do we start with it?",
        a: "BrainMap is a map of your brain’s activity. It shows us what is happening in your brain right now and which therapies suit you. That way we don’t guess: your plan starts from what we see on the map, not from assumptions.",
      },
      {
        q: "How does the membership work?",
        a: "After BrainMap, we go through the map together and you get our recommendations. Then you choose your membership yourself: 4, 6 or 8 credits a month. One credit is either a psychotherapy session or one cycle of sessions on 5 of the clinic’s devices.",
      },
      {
        q: "How much does it cost?",
        a: "4 credits a month cost 2,000 RON, 6 credits 2,750 RON and 8 credits 3,500 RON. If you choose a 24- or 48-week commitment, you get a better price per therapy and extra benefits. We present them after your BrainMap assessment, together with your plan.",
      },
      {
        q: "How do I book my visits?",
        a: "You book a slot when you have time and come to the clinic. Each visit uses one credit from your membership. You don’t have to keep count: we track your credits and always tell you how many you have left.",
      },
      { q: "What happens to credits I don’t use in a month?", a: null },
      { q: "Can I change my membership along the way?", a: null },
      {
        q: "Can I carry on with NeuroFit after a programme at the clinic?",
        a: "Yes. If you have already done a programme at Emmanuel CliniX, NeuroFit helps you keep the routine going in the long run.",
      },
    ],
  },
  final: {
    eyebrow: "Next step",
    title: "Make brain wellness part of *your routine*",
    text: "After you apply, we call you for a chat. If the programme suits you, we start with the BrainMap assessment.",
    cta: "Apply",
  },
  apply: {
    title: "Apply for NeuroFit",
    subtitle: "A few questions to see whether the programme suits you.",
    progress: "Step {n} of {total}",
    steps: ["About you", "The programme", "How we contact you"],
    change: {
      label: "What would you like to change?",
      hint: "You can choose more than one.",
      options: [
        "Sleep better",
        "Handle stress better",
        "Concentrate more easily",
        "Have more energy",
        "Be more emotionally balanced",
        "Keep my mind sharp in the long run",
        "Something else",
      ],
      otherIndex: 6,
    },
    duration: {
      label: "How long have you felt this way?",
      options: ["For a few weeks", "For a few months", "For over a year"],
    },
    tried: {
      label: "Have you tried anything for it so far?",
      options: [
        "No, this is the first time I’m looking for a solution",
        "Yes, but without the result I wanted",
        "Yes, and I want to continue what I started",
        "Something else",
      ],
      otherIndex: 3,
    },
    occupation: {
      label: "What do you do?",
      options: [
        "Entrepreneur / I run my own business",
        "Manager / leadership role",
        "Professional (doctor, lawyer, architect, etc.)",
        "Something else",
      ],
      otherIndex: 3,
    },
    age: {
      label: "How old are you?",
      options: ["Under 30", "30–44", "45–59", "60+"],
    },
    rhythm: {
      label: "What pace do you have in mind?",
      options: [
        "4 credits / month – once a week",
        "6 credits / month – once or twice a week",
        "8 credits / month – twice a week",
        "Not sure yet, I’d like your recommendation after BrainMap",
      ],
    },
    planOption: { "4": 0, "6": 1, "8": 2 },
    start: {
      label: "When would you like to start?",
      options: ["As soon as possible", "Within the next month", "I’m just looking for now"],
    },
    travel: {
      label: "Can you get to the clinic in Bucharest at least once a week?",
      options: ["Yes", "Not sure", "No"],
    },
    treatment: {
      label: "Are you currently being treated for a neurological or psychiatric diagnosis?",
      options: ["No", "Yes", "I’d rather discuss it on the phone"],
    },
    contactTitle: "Your details",
    callTime: {
      label: "When would you prefer us to call?",
      options: ["Morning", "Afternoon", "Evening"],
    },
    reason: { label: "What made you apply now?", placeholder: "Tell us in a few words." },
    otherPlaceholder: "Tell us briefly",
    optional: "(optional)",
    chooseOne: "Choose one option.",
    chooseAtLeastOne: "Choose at least one option.",
    writeOther: "Tell us briefly what.",
    back: "Back",
    next: "Continue",
    submit: "Send my application",
    close: "Close",
    successTitle: "Thank you, we’ve received your application.",
    successText: "We’ll call you as soon as we can for a chat. If the programme suits you, the next step is the BrainMap assessment.",
    successClose: "Back to the page",
  },
  footer: {
    line: "NeuroFit by Emmanuel CliniX · A brain wellness programme.",
    disclaimer: "The information on this page does not replace medical assessment, diagnosis or treatment.",
    back: "Go to Emmanuel CliniX",
  },
};
