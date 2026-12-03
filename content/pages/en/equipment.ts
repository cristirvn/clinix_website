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
    lead: "Each device, in short: what it is, how a session goes and what you feel. So you know exactly what to expect before you come in.",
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
      tagline: "A headset with sensors that listens to the brain’s electrical activity and puts it on a map.",
      intro:
        "The sensors in the headset record the electrical signals your brain produces naturally. Software compares them with reference values and shows them on a colour map. The headset only reads. It sends nothing to the brain.",
      steps: [
        "You sit in a chair, fully clothed, and we put the headset on.",
        "You sit quietly for a few minutes with your eyes closed, then a few minutes with them open.",
        "The device records your brain’s activity and builds the map.",
        "The specialist explains the map to you on the spot, in plain words.",
      ],
      feel: "You feel the headset on your head, like a slightly snug cap. That’s all. It doesn’t hurt, tingle or make any noise.",
      duration: "About 30 minutes",
      model: "iMediSync headset [exact model to be added]",
      videoTitle: "How the BrainMap headset works",
      serviceLink: "All about BrainMap",
    },
    neurofeedback: {
      name: "Neurofeedback",
      kind: "Training",
      tagline: "Your brain sees its own activity on screen and learns, session by session, a steadier rhythm.",
      intro:
        "Sensors read your brain’s activity in real time. When your brain settles into the target rhythm, you get a signal straight away: the picture brightens or the sound becomes clearer. The brain learns from these signals, much as the body learns a repeated exercise.",
      steps: [
        "We start from your BrainMap, so we know what we are training.",
        "We place a few sensors on your head. They only read; they send nothing.",
        "You watch a film or listen to a sound that changes with your brain’s activity.",
        "At the end we note what has changed since the last session.",
      ],
      feel: "Nothing special. You sit back in the chair and watch the screen. Some people feel calm or pleasantly tired afterwards.",
      duration: "30–45 minutes",
      model: "[Neurofeedback system to be added]",
      videoTitle: "How neurofeedback works",
      serviceLink: "All about neurofeedback",
    },
    tavns: {
      name: "taVNS",
      kind: "Gentle stimulation",
      tagline: "A small device connected to an electrode that clips onto your ear.",
      intro:
        "A branch of the vagus nerve, the nerve that helps the body calm down, runs just under the skin of the ear. The device sends very weak electrical pulses there, through an electrode resting on the skin. Nothing pricks and nothing enters your body.",
      steps: [
        "You sit in an armchair, fully clothed.",
        "We clip the electrode onto your ear.",
        "We switch the device on and adjust the intensity together until it feels comfortable.",
        "You relax for the length of the session, then get on with your day.",
      ],
      feel: "A light tingle on the ear, or nothing at all. Many people close their eyes or listen to music.",
      duration: "About 20–30 minutes",
      model: "[taVNS device to be added]",
      videoTitle: "How the taVNS device works",
      serviceLink: "All about taVNS",
    },
    tpbm: {
      name: "tPBM",
      kind: "Light",
      tagline: "A light headset that gives off near-infrared light.",
      intro:
        "Inside the headset are small near-infrared light sources. The light passes through the skin and bone to the surface of the brain. It does not use the kind of radiation used in X-rays.",
      steps: [
        "You tell us which medicines you take. Some make the skin more sensitive to light.",
        "You sit in an armchair, fully clothed, and we put the headset on.",
        "We start the programme set for you from the tablet.",
        "At the end we take the headset off and you go back to your day.",
      ],
      feel: "A slight warmth, or nothing. It is quiet and it doesn’t hurt.",
      duration: "About 20 minutes",
      model: "iMediSync headset [exact model to be added]",
      videoTitle: "How the tPBM headset works",
      serviceLink: "All about tPBM",
    },
    ces: {
      name: "CES",
      kind: "Gentle stimulation",
      tagline: "A small device with two clips that attach to your earlobes.",
      intro:
        "The device sends a very weak current, measured in microamps, through the two clips. It is so weak that most people don’t feel it at all. The method has been used for decades as support for relaxation and sleep.",
      steps: [
        "You sit in an armchair, fully clothed.",
        "We attach a clip to each earlobe.",
        "We adjust the intensity together with you.",
        "You relax. If you feel sleepy, stay a few minutes longer before you leave.",
      ],
      feel: "Most people feel nothing, or just a light tingle. Some relax so much that they feel sleepy.",
      duration: "About 20–40 minutes",
      model: "[CES device to be added]",
      videoTitle: "How the CES device works",
      serviceLink: "All about CES",
    },
    emsella: {
      name: "EmSella",
      kind: "Pelvic floor",
      tagline: "A chair that trains the pelvic floor muscles while you sit, fully clothed.",
      intro:
        "The seat of the chair holds a coil that creates an electromagnetic field. The field reaches the pelvic floor muscles and makes them contract strongly, again and again, including the deep fibres you can’t work on your own.",
      steps: [
        "You sit on the chair, fully clothed.",
        "The specialist starts the programme and sets the intensity on the console.",
        "You feel the muscles contract and relax, in time with the device.",
        "After 28 minutes you get up and carry on with your day.",
      ],
      feel: "Tingling and strong but painless contractions around the pelvis. The intensity is adjusted to how you feel.",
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
