import type { BrainmapPage } from "./types";

// Client's HTML, Dec 2026 — word for word, without the price (see types.ts).
export const BRAINMAP_RO: BrainmapPage = {
  seo: {
    title: "BrainMap: vezi, în 30 de minute, cum lucrează creierul tău — Emmanuel CliniX",
    description:
      "BrainMap este o scanare qEEG care transformă activitatea creierului într-o hartă pe care o înțelegi. Pentru adulți și copii de la 4 ani. Fără ace, fără radiații, cu interpretare în aceeași vizită.",
  },
  headerCta: "Programează-te",
  cta: "Programează BrainMap →",
  hero: {
    tag: "BrainMap · Evaluare qEEG",
    title: "Vezi, în 30 de minute, cum lucrează creierul tău",
    sub: "BrainMap transformă activitatea creierului într-o hartă pe care o înțelegi. Pentru adulți și copii de la 4 ani, cu interpretare în aceeași vizită.",
    micro: "Completezi un formular scurt și te sunăm noi.",
    chips: ["Scanare de 30 de minute", "Fără radiații, fără ace", "Interpretare în aceeași vizită", "De la 4 ani, fără trimitere"],
  },
  vsl: {
    tag: "Începe de aici",
    title: "BrainMap, explicat de la zero",
    sub: "Ce măsurăm, cum arată o hartă reală și ce faci cu ea după. Uită-te înainte să decizi.",
    playerTitle: "BrainMap, explicat de la zero",
    note: "Scanare, interpretare, consult și raport",
  },
  what: {
    tag: "Ce este",
    title: "Ce este, de fapt, un BrainMap",
    intro:
      "Creierul tău produce activitate electrică în fiecare secundă, când vorbești, când gândești și chiar când dormi. BrainMap, numit și qEEG, o citește cu ajutorul unor senzori așezați pe cap și o transformă într-o hartă.",
    cards: [
      {
        title: "Ce citește",
        text: "Activitatea electrică a creierului, așa cum e ea acum. Senzorii doar ascultă, ca un microfon. Nu trimit nimic în corp.",
      },
      {
        title: "Ce arată",
        text: "Zonele care lucrează prea mult, zonele care lucrează prea încet și cum se leagă asta de felul în care te simți zi de zi.",
      },
      {
        title: "Ce nu este",
        text: "BrainMap nu caută leziuni și nu pune diagnostic. RMN-ul arată cum e construit creierul. BrainMap arată cum lucrează, secundă cu secundă.",
      },
    ],
  },
  why: {
    tag: "De ce contează",
    title: "Îți verifici inima și sângele, dar creierul aproape niciodată",
    text: "De creier depind somnul, energia, concentrarea, memoria, felul în care reacționezi la stres și starea ta de spirit. Și totuși, nimeni nu ți-a arătat, concret, cum lucrează.",
    quote: "E greu să îmbunătățești ceva ce n-ai văzut niciodată.",
    organsLabel: "Ce verifici de obicei",
    organs: [
      { name: "Inima", status: "Verificată", seen: true },
      { name: "Analizele de sânge", status: "Verificate", seen: true },
      { name: "Tensiunea", status: "Verificată", seen: true },
      { name: "Vederea", status: "Verificată", seen: true },
      { name: "Creierul", status: "Nevăzut", seen: false },
    ],
  },
  gains: {
    tag: "Cum te ajută",
    title: "Ce câștigi după un BrainMap",
    items: [
      { icon: "pin", title: "Afli unde ești acum", text: "Vezi ce funcționează bine în creierul tău și ce merită atenție. Pornești de la date despre tine." },
      {
        icon: "link",
        title: "Înțelegi de ce simți ce simți",
        text: "Harta face legătura dintre activitatea creierului și felul în care dormi, te concentrezi și reacționezi.",
      },
      {
        icon: "compass",
        title: "Știi de unde să începi",
        text: "Primești recomandări făcute pentru tine, pe care le poți aplica singur, acasă, fără alte costuri.",
      },
      {
        icon: "choice",
        title: "Alegi informat ce urmează",
        text: "Dacă vrei să mergi mai departe, orice program pornește de la harta ta. Dacă nu, harta rămâne a ta.",
      },
    ],
    everyone: {
      title: "Pentru oricine vrea să vadă ce se întâmplă în creierul lui",
      ages: ["Copii de la 4 ani", "Adolescenți", "Adulți", "Vârstnici"],
      text: "Unii vin ca să-și țină creierul în formă. Alții, pentru că ceva nu mai merge ca înainte. Alții, doar ca să știe cum stau. Harta le arată tuturor același lucru: cum lucrează creierul lor acum.",
    },
  },
  how: {
    tag: "Cum decurge",
    title: "Întâi măsurăm, abia apoi recomandăm",
    sub: "Vizita durează aproximativ o oră. După aceea îți continui ziua exact cum ai plănuit-o.",
    photoAlt: "Harta BrainMap explicată pe laptop, pacienta purtând casca iMediSync",
    steps: [
      {
        pill: "30 min",
        title: "Scanarea",
        text: "Îți punem pe cap o cască cu senzori. Stai pe scaun, îmbrăcat, întâi cu ochii închiși, apoi cu ei deschiși.",
      },
      {
        pill: "Pe ecran",
        title: "Harta activității creierului tău",
        text: "Vezi ce zone lucrează prea mult, ce zone lucrează prea încet și cum se leagă asta de ce simți zi de zi. Vorbim despre creierul tău, nu despre cazuri generale.",
      },
      {
        pill: "Aceeași zi",
        title: "Interpretarea și consultul",
        text: "Îți explicăm harta pe limba ta, fără termeni medicali, și urmează consultul psihologic. Pleci știind unde ești și ce opțiuni ai.",
      },
    ],
    calm: "Nu îți intră nimic în corp și nu primești niciun medicament. Nu are radiații, nu are ace și nu doare.",
  },
  offer: {
    tag: "Ce primești",
    title: "Tot ce primești, într-o singură vizită",
    items: [
      { title: "Scanarea BrainMap", text: "Aproximativ 30 de minute. Rămâi îmbrăcat." },
      { title: "Interpretarea hărții, pe loc", text: "Pe limba ta, fără termeni medicali." },
      { title: "Consult psihologic", text: "În aceeași vizită. Nu mai revii pentru el." },
      { title: "Raportul tău în PDF", text: "Interpretarea completă și recomandări pentru tine, pe mail sau pe WhatsApp." },
    ],
    totalSmall: "Tot ce e mai sus",
    totalLabel: "Evaluarea BrainMap completă",
    deduction: "Dacă alegi să continui cu un program la noi, îți scădem integral suma din el.",
    priceLink: "Vezi prețul pentru clinica ta",
    risk: [
      { title: "Harta și raportul rămân ale tale", text: "Orice ai decide după vizită, rămân la tine." },
      { title: "Vorbim înainte să plătești", text: "Dacă vedem că nu te putem ajuta, îți spunem de la telefon, înainte să vii la clinică." },
      { title: "Decizia e a ta", text: "După interpretare îți spunem ce opțiuni ai. Fără nicio obligație." },
    ],
    note: "Completezi un formular scurt și te sunăm noi.",
  },
  proof: {
    tag: "Rezultate",
    title: "Nu trebuie să ne crezi pe cuvânt",
    sub: "Ascultă-i pe cei care au trecut deja prin BrainMap.",
    reviews: "100+ recenzii pe Google",
    caption: "Testimonial complet",
    playLabel: "Pornește testimonialul",
    prev: "Testimonialul anterior",
    next: "Testimonialul următor",
    dot: "Testimonialul",
    dotsLabel: "Navighează printre testimoniale",
  },
  faq: {
    tag: "FAQ",
    title: "Întrebări frecvente",
    items: [
      {
        q: "Trebuie să am o problemă ca să vin?",
        a: "Nu. Mulți vin doar ca să știe cum stau sau ca să-și țină creierul în formă. Harta îți arată cum lucrează creierul tău acum, orice motiv ai avea.",
      },
      {
        q: "De la ce vârstă se poate face un BrainMap?",
        a: "De la 4 ani. Pentru un copil, completezi tu formularul și ne spui la telefon tot ce trebuie să știm.",
      },
      {
        q: "E același lucru cu un RMN?",
        a: "RMN-ul arată cum e construit creierul, iar BrainMap arată cum lucrează, secundă cu secundă. Nu caută leziuni și nu pune diagnostic. Îți arată tiparele din spatele lucrurilor pe care le simți.",
      },
      {
        q: "Doare? E sigur?",
        a: "Nu doare. Senzorii doar citesc activitatea creierului. Nu îți intră nimic în corp, nu are radiații, nu are ace și nu primești niciun medicament.",
      },
      { q: "Am nevoie de trimitere de la medicul de familie?", a: "Nu. Te poți programa direct." },
      {
        q: "Iau medicamente. Le opresc înainte?",
        a: "Nu opri nimic de capul tău. Vorbește întâi cu medicul care ți le-a prescris. Pe noi anunță-ne la telefon ce iei, ca să ținem cont când citim harta.",
      },
      {
        q: "Ce se întâmplă după scanare?",
        a: "Ne uităm împreună pe hartă și îți spunem ce opțiuni ai. Hotărăști tu dacă mergi mai departe, fără nicio obligație. Dacă alegi un program la noi, suma pentru BrainMap se scade integral din el.",
      },
      {
        q: "Ce îmi puteți promite?",
        a: "Că pleci știind clar unde ești și ce urmează. Restul se construiește în timp, așa că nu promitem rezultate după o singură vizită.",
      },
      {
        q: "Cât se așteaptă pentru o programare?",
        a: "Depinde de locurile libere. Te sunăm în cel mai scurt timp și găsim împreună o oră care ți se potrivește.",
      },
      { q: "Ce se întâmplă cu datele mele?", a: "Rămân confidențiale. Le folosim doar pentru evaluare și nu le dăm nimănui." },
    ],
  },
  book: {
    tag: "Programare",
    title: "Vezi ce se întâmplă în creierul tău",
    sub: "Lasă-ne câteva detalii și te sunăm noi în cel mai scurt timp, ca să găsim împreună o oră potrivită.",
    flow: ["Completezi formularul", "Te sunăm și stabilim ora", "Vii o oră la clinică", "Pleci cu harta și raportul tău"],
  },
  form: {
    forWhomLabel: "Pentru cine este programarea?",
    forWhom: ["Pentru mine", "Pentru copilul meu", "Pentru altcineva din familie"],
    nameLabel: "Numele tău",
    ageLabel: "Vârsta persoanei evaluate",
    phoneLabel: "Telefon",
    emailLabel: "Email",
    interestLabel: "Ce vrei să afli?",
    interest: ["Cum funcționează creierul, în general", "Somn și energie", "Stres și stare de spirit", "Concentrare și memorie", "Altceva"],
    messageLabel: "Vrei să ne spui ceva înainte să te sunăm?",
    optional: "(opțional)",
    note: "Un BrainMap include scanarea, interpretarea pe loc, consultul psihologic și raportul PDF.",
    consentBefore: "Sunt de acord să fiu contactat în legătură cu cererea mea și cu prelucrarea datelor conform ",
    consentLink: "politicii de confidențialitate",
    errConsent: "Bifează acordul ca să poți trimite cererea.",
    submit: "Trimite cererea →",
    submitting: "Se trimite…",
    foot: "Nu plătești nimic acum. Datele tale sunt confidențiale.",
    errForWhom: "Alege pentru cine este programarea.",
    errName: "Te rugăm să îți scrii numele.",
    errAge: "Scrie vârsta persoanei evaluate (de la 4 ani).",
    successTitle: "Am primit cererea ta",
    successText: "Te sunăm în cel mai scurt timp ca să stabilim împreună ora.",
  },
  sticky: { label: "BrainMap", sub: "Scanare, interpretare, consult și raport" },
  nav: { title: "Pagină", video: "Video", how: "Cum decurge", results: "Rezultate", faq: "FAQ", book: "Programează-te" },
  legal:
    "BrainMap este un instrument de evaluare inițială și nu constituie diagnostic medical. Rezultatele pot varia. Pentru simptome severe, recomandăm consultarea unui medic specialist.",
};
