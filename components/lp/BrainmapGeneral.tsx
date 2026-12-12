import type { ReactNode } from "react";
import { Container, Eyebrow, Faq, HeroPanel, Section, buttonClass, keepHyphenated } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Photo } from "@/components/ui/Photo";
import { L } from "@/components/ui/L";
import { ArrowIcon, PinIcon } from "@/components/ui/icons";
import { Stars } from "@/components/ui/GoogleReviews";
import { FunnelFooter } from "@/components/layout/FunnelChrome";
import { BrainmapGeneralForm } from "@/components/lp/BrainmapGeneralForm";
import { Testimonials } from "@/components/lp/Testimonials";
import { StickyBar } from "@/components/lp/StickyBar";
import { EegTrace } from "@/components/lp/EegTrace";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPage } from "@/components/seo/schema";
import { RelatedArticles } from "@/components/pages/RelatedArticles";
import type { Locale } from "@/lib/i18n";
import { CLINIC } from "@/lib/site";
import type { BrainmapPage } from "@/content/brainmap/types";

const HERO_ID = "lp-hero";
/** The booking section. `#aplica` so the funnel header's button finds it (HeaderApply). */
const FORM_ID = "aplica";

/**
 * `/brainmap` — the client's HTML page (Dec 2026), rebuilt on the site's
 * design system and at the site's full width (the HTML felt narrow): hero,
 * the video, what BrainMap is, why it matters, what you gain, how the visit
 * goes, what you get, results, questions, booking. One action everywhere:
 * "Programează BrainMap" → the form. Phone first: one column, big taps.
 */
export function BrainmapGeneral({ locale, p }: { locale: Locale; p: BrainmapPage }) {
  const cta = (variant: "cta" | "light" = "cta", extra = "") => (
    <a href={`#${FORM_ID}`} className={buttonClass(variant, "lg", `btn-shine group w-full sm:w-auto ${extra}`)}>
      {p.cta.replace(/\s*→\s*$/, "")}
      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );

  return (
    <>
      {/* 1 · HERO */}
      <HeroPanel id={HERO_ID}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[8%] top-[6%] -z-10 hidden w-[52%] opacity-80 mix-blend-screen md:block lg:-right-[4%] lg:w-[48%]"
        >
          <div className="animate-float aspect-[16/10]">
            <Photo image="heroBrain" locale={locale} width={1400} priority />
          </div>
        </div>
        <div className="max-w-3xl md:max-w-[58%] lg:max-w-3xl">
          <p className="chip rise-in">
            <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-current" />
            {p.hero.tag}
          </p>
          <h1 className="t-h1 rise-in mt-7" style={{ animationDelay: "80ms" }}>
            {keepHyphenated(p.hero.title)}
          </h1>
          <p className="t-lead rise-in mt-7 max-w-2xl text-on-dark-soft" style={{ animationDelay: "160ms" }}>
            {p.hero.sub}
          </p>
          <div className="rise-in mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6" style={{ animationDelay: "240ms" }}>
            {cta()}
            <p className="text-base text-on-dark-soft">{p.hero.micro}</p>
          </div>
        </div>
        <EegTrace tone="dark" className="mt-16 hidden text-on-dark sm:block lg:mt-20" />
        <ul className="mt-12 grid grid-cols-1 gap-3.5 border-t border-on-dark/15 pt-8 sm:mt-6 sm:grid-cols-2 sm:gap-3 sm:border-0 sm:pt-0 lg:grid-cols-4">
          {p.hero.chips.map((chip) => (
            <li key={chip} className="flex items-center gap-3 text-base sm:glass sm:rounded-2xl sm:px-5 sm:py-4">
              <span aria-hidden="true" className="h-2.5 w-2.5 flex-none rounded-full bg-lime" />
              {chip}
            </li>
          ))}
        </ul>
      </HeroPanel>

      {/* 2 · VIDEO */}
      <Section id="video">
        <Head tag={p.vsl.tag} title={p.vsl.title} lead={p.vsl.sub} />
        <Reveal className="mx-auto max-w-5xl">
          <VideoPlayer video="brainmapVsl" title={p.vsl.playerTitle} className="shadow-[var(--shadow-float)]" />
        </Reveal>
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          {cta()}
          <p className="text-base text-ink-soft">{p.vsl.note}</p>
        </div>
      </Section>

      {/* 3 · CE ESTE */}
      <Section tone="alt">
        <Head tag={p.what.tag} title={p.what.title} />
        <p className="mx-auto -mt-4 mb-12 max-w-3xl text-center text-lg leading-relaxed text-ink-soft sm:-mt-6 sm:mb-16 sm:text-xl">{p.what.intro}</p>
        <ul className="grid gap-5 md:grid-cols-3">
          {p.what.cards.map((card, i) => (
            <li key={card.title}>
              <Reveal delay={i * 90} className="h-full">
                <div className="h-full rounded-[var(--radius-media)] border border-line bg-surface p-7 text-ink shadow-[var(--shadow-lift)] sm:p-9">
                  <span className="font-display text-lg text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-2xl sm:text-[1.75rem]">{card.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-ink-soft">{card.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* 4 · DE CE CONTEAZĂ */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>{p.why.tag}</Eyebrow>
            <h2 className="t-h2">{keepHyphenated(p.why.title)}</h2>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{p.why.text}</p>
            <p className="mt-9 border-l-4 border-accent pl-6 font-display text-[1.75rem] leading-snug sm:text-[2.1rem]">{p.why.quote}</p>
          </div>
          <Reveal className="lg:col-span-5">
            <ul aria-label={p.why.organsLabel} className="overflow-hidden rounded-[var(--radius-media)] border border-line bg-surface text-ink shadow-[var(--shadow-lift)]">
              {p.why.organs.map((o) => (
                <li
                  key={o.name}
                  className={`flex min-h-16 items-center justify-between gap-4 border-b border-line px-6 py-4 text-lg last:border-b-0 sm:px-8 ${
                    o.seen ? "" : "bg-bg-alt font-semibold"
                  }`}
                >
                  <span>{o.name}</span>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.9rem] font-semibold ${
                      o.seen ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                    }`}
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                    {o.status}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* 5 · CE CÂȘTIGI + PENTRU CINE */}
      <Section tone="alt">
        <Head tag={p.gains.tag} title={p.gains.title} />
        <ul className="grid gap-5 sm:grid-cols-2">
          {p.gains.items.map((g, i) => (
            <li key={g.title}>
              <Reveal delay={(i % 2) * 90} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-[var(--radius-media)] border border-line bg-surface p-7 text-ink sm:flex-row sm:gap-5 sm:p-9">
                  <span aria-hidden="true" className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                    <GainIcon kind={g.icon} />
                  </span>
                  <div>
                    <h3 className="text-[1.4rem] leading-tight sm:text-2xl">{g.title}</h3>
                    <p className="mt-2.5 text-lg leading-relaxed text-ink-soft">{g.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal>
          <div
            data-tone="dark"
            className="bg-vital grain relative isolate mt-5 grid gap-8 overflow-hidden rounded-[var(--radius-media)] p-7 text-on-dark sm:mt-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-12"
          >
            <div>
              <h3 className="text-[1.6rem] leading-tight sm:text-[2rem]">{p.gains.everyone.title}</h3>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {p.gains.everyone.ages.map((a) => (
                  <li key={a} className="rounded-full bg-on-dark/10 px-4 py-2 text-[0.98rem] font-semibold ring-1 ring-on-dark/15">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-lg leading-relaxed text-on-dark-soft">{p.gains.everyone.text}</p>
          </div>
        </Reveal>
      </Section>

      {/* 6 · CUM DECURGE */}
      <Section id="cum-decurge">
        <Head tag={p.how.tag} title={p.how.title} lead={p.how.sub} />
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] shadow-[var(--shadow-float)] lg:aspect-[4/5]">
              <Photo image="scan" locale={locale} width={1000} />
            </div>
          </Reveal>
          <ol className="divide-y divide-line border-y border-line lg:col-span-7">
            {p.how.steps.map((s) => (
              <li key={s.title} className="grid gap-4 py-8 sm:grid-cols-[8.5rem_1fr] sm:gap-8 sm:py-10">
                <span className="self-start justify-self-start rounded-full border-2 border-accent px-4 py-1.5 text-sm font-semibold text-accent">{s.pill}</span>
                <div>
                  <h3 className="text-2xl sm:text-[1.75rem]">{s.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="mx-auto mt-12 max-w-4xl rounded-[var(--radius)] bg-bg-alt p-6 text-center text-lg sm:p-8">{p.how.calm}</p>
      </Section>

      {/* 7 · CE PRIMEȘTI */}
      <Section tone="alt" id="ce-primesti">
        <Head tag={p.offer.tag} title={p.offer.title} />
        <Reveal className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-[var(--radius-media)] border border-line bg-surface text-ink shadow-[var(--shadow-float)]">
            <ul className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0">
              {p.offer.items.map((row, i) => (
                <li key={row.title} className={`flex gap-4 p-6 sm:p-8 ${i > 1 ? "sm:border-t sm:border-line" : ""} ${i % 2 ? "sm:border-l sm:border-line" : ""}`}>
                  <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-accent text-on-accent">
                    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
                      <path d="M2.2 6.4 4.8 9 9.8 3.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-[1.4rem]">{row.title}</h3>
                    <p className="mt-1.5 text-ink-soft">{row.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div data-tone="dark" className="bg-vital grain relative isolate flex flex-col gap-5 p-7 text-on-dark sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              <div>
                <p className="text-[0.95rem] text-on-dark-soft">{p.offer.totalSmall}</p>
                <p className="mt-1 font-display text-[1.8rem] leading-tight sm:text-[2.3rem]">{p.offer.totalLabel}</p>
                <p className="mt-3 max-w-xl text-lg text-on-dark-soft">{p.offer.deduction}</p>
              </div>
              <L href="/tarife" className="link-draw inline-flex min-h-11 flex-none items-center gap-2 self-start font-semibold text-on-dark lg:self-center">
                {p.offer.priceLink}
                <ArrowIcon size={18} />
              </L>
            </div>
          </div>
        </Reveal>
        <ul className="mx-auto mt-6 grid max-w-5xl gap-4 md:grid-cols-3">
          {p.offer.risk.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={i * 80} className="h-full">
                <div className="h-full rounded-[var(--radius-media)] border border-line bg-surface p-6 text-ink sm:p-7">
                  <h3 className="text-lg font-semibold sm:text-xl">{r.title}</h3>
                  <p className="mt-2 text-ink-soft">{r.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          {cta()}
          <p className="text-base text-ink-soft">{p.offer.note}</p>
        </div>
      </Section>

      {/* 8 · REZULTATE */}
      <Section id="rezultate">
        <Head tag={p.proof.tag} title={p.proof.title} lead={p.proof.sub}>
          <p className="mt-7 inline-flex items-center gap-3 rounded-full border border-line bg-surface px-5 py-2.5 text-base font-semibold shadow-[var(--shadow-lift)]">
            <Stars className="text-accent" />
            {p.proof.reviews}
          </p>
        </Head>
        <Testimonials copy={{ ...p.proof, eyebrow: p.proof.tag, lede: p.proof.sub }} />
      </Section>

      {/* 9 · FAQ */}
      <Section tone="alt" id="faq" narrow>
        <Head tag={p.faq.tag} title={p.faq.title} />
        <Faq items={p.faq.items} />
        <JsonLd data={faqPage(p.faq.items)} />
      </Section>

      {/* 10 · PROGRAMARE */}
      <Section id={FORM_ID}>
        {/* Label for the funnel header button (HeaderApply). */}
        <span hidden data-apply-label={p.headerCta} />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <Eyebrow>{p.book.tag}</Eyebrow>
              <h2 className="t-h2">{p.book.title}</h2>
              <p className="t-lead mt-6 text-ink-soft">{p.book.sub}</p>
              <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {p.book.flow.map((step, i) => (
                  <li key={step} className="flex items-center gap-4 rounded-[var(--radius)] border border-line bg-bg-alt p-4 text-base font-semibold leading-snug sm:text-lg">
                    <span className="font-display text-xl text-accent tabular-nums sm:text-2xl">{String(i + 1).padStart(2, "0")}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="lg:col-span-7">
            <BrainmapGeneralForm copy={p.form} />
          </div>
        </div>
      </Section>

      <RelatedArticles topics={["brainmap"]} locale={locale} />

      <PageNav p={p} />
      <FunnelFooter locale={locale} legal={p.legal} />
      {/* Room so the sticky bar never covers the footer on a phone. */}
      <div className="h-20 bg-bg md:hidden" aria-hidden="true" />

      <StickyBar label={p.sticky.label} sub={p.sticky.sub} cta={p.headerCta} heroId={HERO_ID} formId={FORM_ID} />
    </>
  );
}

/** Centred section head with the client's small tag above it. */
function Head({ tag, title, lead, children }: { tag: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
      <Eyebrow>{tag}</Eyebrow>
      <h2 className="t-h2">{keepHyphenated(title)}</h2>
      {lead && <p className="t-lead mx-auto mt-6 max-w-[62ch] text-ink-soft">{lead}</p>}
      {children}
    </div>
  );
}

function GainIcon({ kind }: { kind: BrainmapPage["gains"]["items"][number]["icon"] }) {
  if (kind === "pin") return <PinIcon size={22} />;
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (kind === "link")
    return (
      <svg {...common}>
        <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
        <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
      </svg>
    );
  if (kind === "compass")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M12 21v-7M12 14 6 8M12 14l6-6M6 8V4M6 4H2M18 8V4m0 0h4" />
    </svg>
  );
}

function PageNav({ p }: { p: BrainmapPage }) {
  const links: Array<[string, string]> = [
    ["#video", p.nav.video],
    ["#cum-decurge", p.nav.how],
    ["#rezultate", p.nav.results],
    ["#faq", p.nav.faq],
    [`#${FORM_ID}`, p.nav.book],
  ];
  return (
    <nav aria-label={p.nav.title} className="border-t border-line bg-bg text-ink">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-xl">{CLINIC.name}</p>
          <p className="mt-1 text-sm text-ink-soft">Longevity · Wellness · Neuro</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink-soft">{p.nav.title}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="inline-block py-2 hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </nav>
  );
}
