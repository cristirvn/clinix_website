import type { EquipmentContent } from "@/content/pages/equipment";

/**
 * `/equipment` — MOCKUP copy, mirroring `ro/equipment.ts` (first draft for the
 * clinic to correct). No "treat" / "diagnose" / medical promises. Values in
 * "[…]" are still to be filled in by the clinic (also from /admin).
 */
export const equipment: EquipmentContent = {
  seo: {
    title: "Our equipment — how each device works",
    description:
      "BrainMap (qEEG), neurofeedback, taVNS, tPBM, CES and EmSella: what each device does, how a session goes and what you feel. Emmanuel CliniX, Bucharest.",
  },
  hero: {
    eyebrow: "Equipment",
    title: "How our equipment works",
    lead: "Each device, in short: what it is, how a session goes and what you feel.",
  },
  labels: {
    index: "Choose a device",
    how: "How it works",
    feel: "What you feel during the session",
    duration: "How long it takes",
    model: "The device we use",
  },
  devices: {
    brainmap: {
      name: "BrainMap · qEEG",
      kind: "Assessment",
      tagline: "A headset with sensors that puts your brain’s activity on a map.",
      intro: "The headset only reads the brain’s signals. It sends nothing in.",
      steps: [
        "We put the headset on your head.",
        "You sit quietly for a few minutes, eyes closed, then open.",
        "The specialist explains your map on the spot.",
      ],
      feel: "Just the headset on your head. It doesn’t hurt.",
      duration: "About 30 minutes",
      model: "iMediSync headset [exact model to be added]",
      videoTitle: "How the BrainMap headset works",
      serviceLink: "All about BrainMap",
    },
    neurofeedback: {
      name: "Neurofeedback",
      kind: "Training",
      tagline: "Your brain sees its own activity on screen and learns a steadier rhythm.",
      intro: "When the brain finds the right rhythm, the picture or sound changes. That is how it learns, session by session.",
      steps: [
        "We start from your BrainMap.",
        "We place a few sensors on your head.",
        "You watch a film that responds to your brain.",
      ],
      feel: "Nothing special. You sit back and watch the screen.",
      duration: "30–45 minutes",
      model: "[Neurofeedback system to be added]",
      videoTitle: "How neurofeedback works",
      serviceLink: "All about neurofeedback",
    },
    tavns: {
      name: "taVNS",
      kind: "Gentle stimulation",
      tagline: "A small electrode that clips onto your ear.",
      intro: "Very weak pulses reach the vagus nerve, which helps the body calm down. Nothing pierces the skin.",
      steps: [
        "We clip the electrode onto your ear.",
        "We set the intensity together.",
        "You relax until the end.",
      ],
      feel: "A light tingle, or nothing at all.",
      duration: "About 20–30 minutes",
      model: "[taVNS device to be added]",
      videoTitle: "How the taVNS device works",
      serviceLink: "All about taVNS",
    },
    tpbm: {
      name: "tPBM",
      kind: "Light",
      tagline: "A light headset with infrared light.",
      intro: "The light passes through skin and bone to the brain. No radiation.",
      steps: [
        "You tell us what medication you take.",
        "We put the headset on your head.",
        "We start the programme set for you.",
      ],
      feel: "A gentle warmth, or nothing. It doesn’t hurt.",
      duration: "About 20 minutes",
      model: "iMediSync headset [exact model to be added]",
      videoTitle: "How the tPBM headset works",
      serviceLink: "All about tPBM",
    },
    ces: {
      name: "CES",
      kind: "Gentle stimulation",
      tagline: "A small device with two clips for your ears.",
      intro: "A very weak current that most people don’t even feel. Support for relaxation and sleep.",
      steps: [
        "We clip it onto your earlobes.",
        "We set the intensity together.",
        "You relax until the end.",
      ],
      feel: "Nothing, or a light tingle. Some people fall asleep.",
      duration: "About 20–40 minutes",
      model: "[CES device to be added]",
      videoTitle: "How the CES device works",
      serviceLink: "All about CES",
    },
    emsella: {
      name: "EmSella",
      kind: "Pelvic floor",
      tagline: "A chair that trains the pelvic floor while you stay fully dressed.",
      intro: "An electromagnetic field makes the pelvic muscles contract strongly, deep ones included.",
      steps: [
        "You sit on the chair, fully dressed.",
        "The specialist starts the programme.",
        "After 28 minutes you carry on with your day.",
      ],
      feel: "Strong but painless contractions.",
      duration: "28 minutes",
      model: "BTL EmSella",
      videoTitle: "How the EmSella chair works",
      serviceLink: "All about EmSella",
    },
  },
  cta: {
    title: "It all starts with a map of your brain",
    text: "First we measure with BrainMap. Then we tell you honestly whether any of these devices would suit you.",
    primary: { label: "Book a BrainMap →", href: "/brainmap" },
  },
};
