import type { NeuroFitContent } from "./types";

// Client copy, Dec 2026 ("Site emm - NEUROFIT"): hero, plans, steps, clinic band, FAQ and the application form.
export const NEUROFIT_RO: NeuroFitContent = {
  seo: {
    title: "NeuroFit — sala ta pentru creier, în București",
    description:
      "NeuroFit by Emmanuel CliniX: program de brain wellness & longevity, ca o sală de fitness pentru creier. Abonament lunar pe credite, pornind de la evaluarea BrainMap.",
  },
  nav: {
    label: "Meniu NeuroFit",
    items: [
      { label: "Planuri", href: "#planuri" },
      { label: "Cum funcționează", href: "#cum-functioneaza" },
      { label: "Întrebări", href: "#intrebari" },
    ],
    cta: "Aplică",
  },
  hero: {
    eyebrow: "Brain wellness în București",
    title: "Vrei să ai un creier *mai echilibrat?*",
    sub: "NeuroFit e un program de brain wellness & longevity. Exact ca o sală de fitness pentru creier.",
    videoTitle: "Prezentarea NeuroFit",
    cta: "Vreau să mă înscriu",
  },
  plans: {
    eyebrow: "Planurile",
    title: "Alegi ritmul. *Noi construim restul.*",
    lead: "Un abonament lunar de credite. Folosești fiecare credit pe terapia de care ai nevoie în ziua aceea și o schimbi de la o vizită la alta.",
    credit: {
      badge: "1 = 1",
      title: "1 credit = 1 terapie",
      text: "Fiecare credit îl folosești pe una dintre cele două variante, în funcție de ce ai nevoie.",
      optionsLabel: "Ce poți face cu un credit",
      options: [
        { name: "Psihoterapie", detail: "o ședință" },
        { name: "Aparatura clinicii", detail: "un ciclu de ședințe cu 5 aparate" },
      ],
    },
    recommended: "Recomandat pentru început",
    creditsUnit: "credite / lună",
    perMonth: "/ lună",
    items: [
      {
        id: "8",
        name: "Intensiv",
        credits: "8",
        rhythm: "De două ori pe săptămână",
        price: "3.500 lei",
        perTherapy: "≈ 438 lei / terapie",
        text: "Pentru perioadele aglomerate, când ai nevoie de sprijin des.",
      },
      {
        id: "6",
        name: "Echilibrat",
        credits: "6",
        rhythm: "De 1–2 ori pe săptămână",
        price: "2.750 lei",
        perTherapy: "≈ 458 lei / terapie",
        text: "Destul de des ca să păstrezi continuitatea, fără să-ți rearanjezi agenda.",
        recommended: true,
      },
      {
        id: "4",
        name: "Constant",
        credits: "4",
        rhythm: "O dată pe săptămână",
        price: "2.000 lei",
        perTherapy: "500 lei / terapie",
        text: "Un moment fix în săptămână, doar pentru mintea ta.",
      },
    ],
    apply: "Aplică",
    commitment: {
      eyebrow: "Angajament 24 sau 48 de săptămâni",
      title: "Te angajezi pe termen lung? Primești mai mult.",
      text: "Preț mai bun pe terapie și beneficii pe care planul lunar nu le are. Ți le prezentăm după evaluarea BrainMap, odată cu planul tău personalizat.",
      cta: "Aplică",
    },
    note: "Program de brain wellness. Ai un diagnostic? Discută mai întâi cu un specialist.",
  },
  how: {
    eyebrow: "Cum funcționează",
    title: "Odată ce intri *în NeuroFit.*",
    lead: "Pornim de la evaluarea BrainMap, îți facem un plan personalizat, iar tu vii când ai timp. Iată cei 5 pași, de la prima evaluare până la ședințele tale.",
    steps: [
      {
        title: "Evaluarea BrainMap",
        tag: "Ne ocupăm noi",
        tagTone: "us",
        text: "Facem harta activității creierului tău. Așa vedem ce terapii ți se potrivesc și de ce are nevoie creierul tău.",
      },
      {
        title: "Planul tău personalizat",
        tag: "Împreună",
        tagTone: "together",
        text: "Discutăm împreună ce arată harta și primești un plan cu recomandările noastre: ce terapii și în ce ritm.",
      },
      {
        title: "Îți alegi abonamentul",
        tag: "Tu alegi",
        tagTone: "you",
        text: "Cu planul în față, alegi singur experiența pe care o vrei și numărul de credite pe lună: 4, 6 sau 8.",
      },
      {
        title: "Vii când îți convine",
        tag: "Tu alegi",
        tagTone: "you",
        text: "Îți rezervi locul când ai timp și vii în clinică. Fiecare vizită folosește un credit din abonament.",
      },
      {
        title: "Noi ținem evidența",
        tag: "Ne ocupăm noi",
        tagTone: "us",
        text: "Nu trebuie să numeri nimic. Urmărim noi creditele și îți spunem mereu câte mai ai.",
      },
    ],
    cta: "Aplică",
    note: "După ce aplici, te sunăm pentru o discuție. Dacă programul ți se potrivește, începem cu evaluarea BrainMap.",
  },
  clinic: {
    eyebrow: "Emmanuel CliniX",
    title: "Vrei să știi mai multe despre ce facem în clinică?",
    text: "NeuroFit e construit de Emmanuel CliniX, clinica noastră din București și Londra. Lucrăm cu tehnologii neinvazive pentru creier, alături de psihoterapie și psihiatrie.",
    chips: ["BrainMap", "Neurofeedback", "tPBM", "taVNS", "CES", "Psihoterapie", "Psihiatrie"],
    cta: "Vezi ce aparatură folosim în clinică",
  },
  reviews: {
    eyebrow: "Recenzii Google · Emmanuel CliniX",
    title: "Oamenii ne recomandă",
    ratingLabel: "recenzii pe Google",
    source: "recenzie Google",
  },
  faq: {
    eyebrow: "Întrebări",
    title: "Ce ai vrea să știi înainte",
    items: [
      {
        q: "Ce este NeuroFit?",
        a: "Un program de brain wellness creat de Emmanuel CliniX pentru oameni cu ritm de viață solicitant. Pornim de la o evaluare BrainMap a creierului tău, îți facem un plan personalizat, iar apoi vii în clinică pentru terapii, în ritmul care ți se potrivește.",
      },
      {
        q: "E un program medical?",
        a: "Nu. NeuroFit este un program de brain wellness, nu un tratament medical. Dacă ai un diagnostic sau urmezi un tratament, discută mai întâi cu un specialist. Echipa noastră te poate îndruma.",
      },
      {
        q: "E sigur? Doare?",
        a: "Toate terapiile sunt neinvazive: fără ace, fără medicamente, fără intervenții. Nu doare. La unele aparate poți simți cel mult o ușoară furnicătură. Înainte să începi, facem o verificare de siguranță ca să ne asigurăm că programul ți se potrivește.",
      },
      {
        q: "De ce trebuie să aplic?",
        a: "Pentru că lucrăm cu un număr limitat de oameni și vrem ca fiecare să aibă rezultate. Discutăm întâi cu tine ca să vedem dacă programul ți se potrivește și dacă ți-l putem oferi la nivelul la care ne-am propus.",
      },
      {
        q: "Ce se întâmplă după ce aplic?",
        a: "Te sunăm pentru o discuție despre tine și ce îți dorești. Dacă programul ți se potrivește, programăm evaluarea BrainMap.",
      },
      {
        q: "Ce este evaluarea BrainMap și de ce începem cu ea?",
        // TODO(owner): the client's note "[Prețul evaluării / dacă e inclusă: de completat]" — add it here once decided.
        a: "BrainMap este o hartă a activității creierului tău. Ne arată ce se întâmplă acum în creierul tău și ce terapii ți se potrivesc. Așa nu ghicim: planul tău pornește de la ce vedem pe hartă, nu de la presupuneri.",
      },
      {
        q: "Cum funcționează abonamentul?",
        a: "După BrainMap, discutăm împreună harta și primești recomandările noastre. Apoi îți alegi singur abonamentul: 4, 6 sau 8 credite pe lună. Un credit înseamnă fie o ședință de psihoterapie, fie un ciclu de ședințe cu 5 aparate din clinică.",
      },
      {
        q: "Cât costă?",
        a: "4 credite pe lună costă 2.000 lei, 6 credite 2.750 lei, iar 8 credite 3.500 lei. Dacă alegi un angajament pe 24 sau 48 de săptămâni, ai un preț mai bun pe terapie și beneficii în plus. Ți le prezentăm după evaluarea BrainMap, odată cu planul tău.",
      },
      {
        q: "Cum îmi programez vizitele?",
        a: "Îți rezervi locul când ai timp și vii în clinică. Fiecare vizită folosește un credit din abonament. Nu trebuie să ții socoteala: noi urmărim creditele și îți spunem mereu câte mai ai.",
      },
      // TODO(owner): "De stabilit: se reportează, expiră sau se pot reporta doar în anumite condiții". Hidden while null.
      { q: "Ce se întâmplă cu creditele nefolosite într-o lună?", a: null },
      // TODO(owner): "De stabilit: dacă poate trece la mai multe sau mai puține credite și de când se aplică schimbarea". Hidden while null.
      { q: "Pot schimba abonamentul pe parcurs?", a: null },
      {
        q: "Pot continua cu NeuroFit după un program la clinică?",
        a: "Da. Dacă ai urmat deja un program la Emmanuel CliniX, NeuroFit te ajută să păstrezi rutina pe termen lung.",
      },
    ],
  },
  final: {
    eyebrow: "Următorul pas",
    title: "Fă din brain wellness o parte din *rutina ta*",
    text: "După ce aplici, te sunăm pentru o discuție. Dacă programul ți se potrivește, începem cu evaluarea BrainMap.",
    cta: "Aplică",
  },
  apply: {
    title: "Aplică pentru NeuroFit",
    subtitle: "Câteva întrebări ca să vedem dacă programul ți se potrivește.",
    progress: "Pasul {n} din {total}",
    steps: ["Despre tine", "Programul", "Cum te contactăm"],
    change: {
      label: "Ce ți-ai dori să se schimbe?",
      hint: "Poți alege mai multe.",
      options: [
        "Să dorm mai bine",
        "Să gestionez mai bine stresul",
        "Să mă concentrez mai ușor",
        "Să am mai multă energie",
        "Să fiu mai echilibrat emoțional",
        "Să-mi păstrez mintea ageră pe termen lung",
        "Altceva",
      ],
      otherIndex: 6,
    },
    duration: {
      label: "De cât timp simți asta?",
      options: ["De câteva săptămâni", "De câteva luni", "De peste un an"],
    },
    tried: {
      label: "Ai mai încercat ceva până acum pentru asta?",
      options: [
        "Nu, e prima dată când caut o soluție",
        "Da, dar fără rezultatul pe care îl voiam",
        "Da, și vreau să continui ce am început",
        "Altceva",
      ],
      otherIndex: 3,
    },
    occupation: {
      label: "Cu ce te ocupi?",
      options: [
        "Antreprenor / am propria afacere",
        "Manager / poziție de conducere",
        "Profesie liberală (medic, avocat, arhitect etc.)",
        "Altceva",
      ],
      otherIndex: 3,
    },
    age: {
      label: "Ce vârstă ai?",
      options: ["Sub 30", "30–44", "45–59", "60+"],
    },
    rhythm: {
      label: "Ce ritm ai în vedere?",
      options: [
        "4 credite / lună – o dată pe săptămână",
        "6 credite / lună – de 1–2 ori pe săptămână",
        "8 credite / lună – de două ori pe săptămână",
        "Încă nu știu, aș vrea recomandarea voastră după BrainMap",
      ],
    },
    planOption: { "4": 0, "6": 1, "8": 2 },
    start: {
      label: "Când ai vrea să începi?",
      options: ["Cât mai curând", "În următoarea lună", "Doar mă informez deocamdată"],
    },
    travel: {
      label: "Poți ajunge în clinică, în București, cel puțin o dată pe săptămână?",
      options: ["Da", "Nu sunt sigur", "Nu"],
    },
    treatment: {
      label: "Urmezi în prezent un tratament pentru un diagnostic neurologic sau psihiatric?",
      options: ["Nu", "Da", "Prefer să discutăm la telefon"],
    },
    contactTitle: "Datele tale",
    callTime: {
      label: "Când preferi să te sunăm?",
      options: ["Dimineața", "După-amiaza", "Seara"],
    },
    reason: { label: "Ce te-a făcut să aplici acum?", placeholder: "Spune-ne în câteva cuvinte." },
    otherPlaceholder: "Scrie pe scurt",
    optional: "(opțional)",
    chooseOne: "Alege o variantă.",
    chooseAtLeastOne: "Alege cel puțin o variantă.",
    writeOther: "Scrie pe scurt ce anume.",
    back: "Înapoi",
    next: "Continuă",
    submit: "Trimite aplicația",
    close: "Închide",
    successTitle: "Mulțumim, am primit aplicația ta.",
    successText: "Te sunăm în cel mai scurt timp pentru o discuție. Dacă programul ți se potrivește, următorul pas este evaluarea BrainMap.",
    successClose: "Înapoi la pagină",
  },
  footer: {
    line: "NeuroFit by Emmanuel CliniX · Program de brain wellness.",
    disclaimer: "Informațiile de pe această pagină nu înlocuiesc evaluarea, diagnosticul sau tratamentul medical.",
    back: "Mergi la Emmanuel CliniX",
  },
};
