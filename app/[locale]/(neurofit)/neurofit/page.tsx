import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container, Faq, buttonClass } from "@/components/ui/primitives";
import { L } from "@/components/ui/L";
import { Reveal } from "@/components/ui/Reveal";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { ArrowIcon } from "@/components/ui/icons";
import { GoogleRatingBadge, GoogleReviewCards } from "@/components/ui/GoogleReviews";
import { GoldTitle, NeuroFitMark } from "@/components/neurofit/brand";
import { ApplyButton } from "@/components/neurofit/NeuroFitApply";
import { NeuroFitSticky } from "@/components/neurofit/NeuroFitSticky";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPage } from "@/components/seo/schema";
import { getNeuroFit } from "@/content/neurofit";
import { pageMetadata } from "@/components/seo/meta";
import type { Locale } from "@/lib/i18n";
import type { NeuroFitContent } from "@/content/neurofit/types";

type Props = { params: Promise<{ locale: string }> };

const HERO_ID = "nf-hero";
const FINAL_ID = "nf-final";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const { seo } = getNeuroFit(locale);
  return pageMetadata({ title: seo.title, description: seo.description, path: "/neurofit", locale });
}

/** Small gold caps label (NeuroFit's eyebrow). */
function Label({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-[0.875rem] font-semibold text-accent ${center ?"justify-center":""}`}>
      {children}
    </p>
  );
}

/** Centred section heading: label, title, optional one-line lead. */
function Head({ label, title, lead }: { label: string; title: string; lead?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <Label center>{label}</Label>
      <h2 className="text-[2.1rem] leading-[1.08] sm:text-[3rem] lg:text-[3.4rem]">
        <GoldTitle text={title} />
      </h2>
      {lead && <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">{lead}</p>}
    </div>
  );
}

/** The gold "Aplică" button; it opens the application (with a plan preselected, from a plan card). */
function Apply({ label, plan, variant = "cta", className = "" }: { label: string; plan?: "8" | "6" | "4"; variant?: "cta" | "outline"; className?: string }) {
  return (
    <ApplyButton plan={plan} className={buttonClass(variant, "lg", `group ${className}`)}>
      {label}
      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
    </ApplyButton>
  );
}

const BAND = "scroll-mt-24 py-24 sm:py-32";

/**
 * `/neurofit` — client brief, Dec 2026: title + subtitle, the VSL, one action
 * ("Vreau să mă înscriu"); the plans (4 / 6 / 8 credits, the only prices on
 * the site outside "Servicii & Prețuri"); the five steps once you join; a
 * short band pointing to the clinic's equipment; Google reviews (each opens
 * the real review); questions; a closing band. Every "Aplică" opens the
 * 3-step application (NeuroFitApply). Black + gold (`.theme-neurofit`).
 * Phone first: one column, big buttons, a sticky "Aplică" bar.
 */
export default async function NeuroFitPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const c = getNeuroFit(locale);
  const faq = c.faq.items.filter((i): i is { q: string; a: string } => i.a !== null);

  return (
    <>
      {/* HERO — title, subtitle, VSL, one action */}
      <section id={HERO_ID} className="nf-glow border-b border-line bg-bg-alt pb-20 pt-10 sm:pb-28 sm:pt-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p className="rise-in flex items-center justify-center gap-2.5 text-[0.875rem] font-semibold text-accent">
              <NeuroFitMark size={14} />
              {c.hero.eyebrow}
            </p>
            <h1 className="rise-in mx-auto mt-5 max-w-3xl text-[2.4rem] leading-[1.05] sm:mt-6 sm:text-6xl lg:text-[4.4rem]" style={{ animationDelay: "100ms" }}>
              <GoldTitle text={c.hero.title} />
            </h1>
            <p className="rise-in mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft sm:mt-7 sm:text-xl" style={{ animationDelay: "180ms" }}>
              {c.hero.sub}
            </p>
          </div>

          <div className="rise-in mx-auto mt-9 max-w-4xl sm:mt-12" style={{ animationDelay: "260ms" }}>
            <VideoPlayer video="neurofitVsl" title={c.hero.videoTitle} className="!bg-surface !ring-accent/25" />
          </div>

          <div className="mt-10 text-center sm:mt-12">
            <Apply label={c.hero.cta} className="w-full !px-6 sm:w-auto sm:!px-10" />
          </div>
        </Container>
      </section>

      <Plans c={c.plans} />

      {/* CUM FUNCȚIONEAZĂ — the five steps once you join */}
      <section id="cum-functioneaza" className={`${BAND} bg-bg-alt`}>
        <Container>
          <Head label={c.how.eyebrow} title={c.how.title} lead={c.how.lead} />
          <ol className="mx-auto max-w-4xl divide-y divide-line border-y border-line">
            {c.how.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.75rem_1fr] gap-x-4 py-8 sm:grid-cols-[5.5rem_1fr] sm:gap-x-6 sm:py-10">
                <span aria-hidden="true" className="nf-gold font-display text-[1.7rem] leading-none tabular-nums sm:text-[2.6rem]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[1.35rem] leading-tight sm:text-[1.75rem]">
                    {step.title}
                    <StepTag tone={step.tagTone}>{step.tag}</StepTag>
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-ink-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center sm:mt-14">
            <Apply label={c.how.cta} className="w-full !px-6 sm:w-auto sm:!px-12" />
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-soft">{c.how.note}</p>
          </div>
        </Container>
      </section>

      {/* EMMANUEL CLINIX — what the clinic does, link to the equipment page */}
      <section className="bg-bg py-20 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-6xl">
            <div className="nf-glow grid gap-10 rounded-[var(--radius-panel)] border border-line bg-surface p-7 sm:p-12 lg:grid-cols-[1.5fr_auto] lg:items-center lg:gap-16 lg:p-16">
              <div>
                <Label>{c.clinic.eyebrow}</Label>
                <h2 className="text-[2rem] leading-[1.08] sm:text-[2.6rem] lg:text-[3rem]">{c.clinic.title}</h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{c.clinic.text}</p>
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {c.clinic.chips.map((chip) => (
                    <li key={chip} className="rounded-full border border-line px-4 py-2 text-[0.95rem] text-ink">
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
              <L href="/aparatura" className={buttonClass("cta", "lg", "group w-full !px-6 lg:w-auto lg:!px-9")}>
                {c.clinic.cta}
                <ArrowIcon className="-rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </L>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* RECENZII — each card opens the real review on Google */}
      <section className={`${BAND} bg-bg-alt`}>
        <Container>
          <Head label={c.reviews.eyebrow} title={c.reviews.title} />
          <div className="-mt-4 mb-10 flex justify-center sm:-mt-6 sm:mb-12">
            <GoogleRatingBadge locale={locale} label={c.reviews.ratingLabel} />
          </div>
          <GoogleReviewCards locale={locale} source={c.reviews.source} />
        </Container>
      </section>

      {/* ÎNTREBĂRI */}
      <section id="intrebari" className={`${BAND} bg-bg`}>
        <Container narrow>
          <Head label={c.faq.eyebrow} title={c.faq.title} />
          <Faq items={faq} />
          <JsonLd data={faqPage(faq)} />
        </Container>
      </section>

      {/* ÎNCHIDERE — one more "Aplică" */}
      <section id={FINAL_ID} className="bg-bg pb-24 sm:pb-32">
        <Container narrow>
          <div className="nf-glow rounded-[var(--radius-panel)] bg-bg-alt px-6 py-14 text-center ring-1 ring-accent/30 sm:px-14 sm:py-20">
            <Label center>{c.final.eyebrow}</Label>
            <h2 className="text-[2.1rem] leading-[1.08] sm:text-[2.9rem]">
              <GoldTitle text={c.final.title} />
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">{c.final.text}</p>
            <div className="mt-10">
              <Apply label={c.final.cta} className="w-full !px-6 sm:w-auto sm:!px-12" />
            </div>
          </div>
        </Container>
      </section>

      <NeuroFitSticky label={c.nav.cta} heroId={HERO_ID} finalId={FINAL_ID} />
    </>
  );
}

/** "Ne ocupăm noi" / "Împreună" quiet; "Tu alegi" in gold. */
function StepTag({ tone, children }: { tone: "us" | "together" | "you"; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-body text-[0.72rem] font-semibold uppercase tracking-[0.12em] ${
        tone === "you" ? "border-accent/60 text-accent" : "border-line text-ink-soft"
      }`}
    >
      {children}
    </span>
  );
}

/** PLANURILE — what a credit is, the three monthly plans, the long-term commitment. */
function Plans({ c }: { c: NeuroFitContent["plans"] }) {
  return (
    <section id="planuri" className={`${BAND} bg-bg`}>
      <Container>
        <Head label={c.eyebrow} title={c.title} lead={c.lead} />

        <div className="mx-auto max-w-6xl">
          {/* 1 credit = 1 therapy */}
          <Reveal>
            <div className="grid gap-6 rounded-[var(--radius-media)] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
              <div className="flex items-start gap-5">
                <span
                  aria-hidden="true"
                  className="nf-gold flex h-16 w-16 flex-none items-center justify-center rounded-full border border-accent/50 text-[1.05rem] font-semibold"
                >
                  {c.credit.badge}
                </span>
                <div>
                  <h3 className="text-[1.35rem] leading-tight sm:text-[1.5rem]">{c.credit.title}</h3>
                  <p className="mt-1.5 max-w-md text-base leading-relaxed text-ink-soft sm:text-[1.05rem]">{c.credit.text}</p>
                </div>
              </div>
              <div>
                <p className="text-[0.9rem] font-semibold text-ink-soft">{c.credit.optionsLabel}</p>
                <ul className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  {c.credit.options.map((o) => (
                    <li key={o.name} className="rounded-full border border-line px-4 py-2.5 text-[0.98rem] leading-snug">
                      <span className="font-semibold text-accent">{o.name}</span>
                      <span className="text-ink"> · {o.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* The three plans */}
          <ul className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-3 lg:gap-6">
            {c.items.map((p, i) => (
              <li key={p.id} className={p.recommended ? "pt-3.5 lg:pt-0" : ""}>
                <Reveal delay={i * 80} className="h-full">
                  <article
                    className={`relative flex h-full flex-col rounded-[var(--radius-media)] p-7 sm:p-9 ${
                      p.recommended ? "nf-glow border border-accent/70 bg-surface shadow-[var(--shadow-float)]" : "border border-line bg-surface/60"
                    }`}
                  >
                    {p.recommended && (
                      <span className="absolute -top-3.5 left-7 rounded-full bg-accent px-3.5 py-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-on-accent sm:left-9">
                        {c.recommended}
                      </span>
                    )}
                    <h3 className="font-body text-base font-semibold text-ink-soft">{p.name}</h3>
                    <p className="mt-3 flex items-baseline gap-3">
                      <span className="nf-gold font-display text-[4rem] font-semibold leading-[0.9] tracking-[-0.04em]">{p.credits}</span>
                      <span className="text-[1.3rem] font-semibold">{c.creditsUnit}</span>
                    </p>
                    <p className="mt-3 text-lg text-ink-soft">{p.rhythm}</p>
                    <div className="nf-rule my-7" />
                    <p className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-[2.5rem] font-semibold leading-none tracking-[-0.03em]">{p.price}</span>
                      <span className="text-base text-ink-soft">{c.perMonth}</span>
                    </p>
                    <p className="mt-2 text-[0.95rem] text-ink-soft">{p.perTherapy}</p>
                    <p className="mt-6 flex-1 text-lg leading-relaxed text-ink-soft">{p.text}</p>
                    <Apply label={c.apply} plan={p.id} variant={p.recommended ? "cta" : "outline"} className="mt-8 w-full" />
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* Long-term commitment */}
          <Reveal>
            <div className="mt-6 grid gap-6 rounded-[var(--radius-media)] border border-line bg-surface p-7 sm:mt-8 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
              <div>
                <p className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-accent">{c.commitment.eyebrow}</p>
                <h3 className="mt-3 text-[1.5rem] leading-tight sm:text-[1.8rem]">{c.commitment.title}</h3>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{c.commitment.text}</p>
              </div>
              <Apply label={c.commitment.cta} variant="outline" className="w-full lg:w-auto lg:!px-10" />
            </div>
          </Reveal>

          <p className="mx-auto mt-10 max-w-2xl text-center text-base text-ink-soft">{c.note}</p>
        </div>
      </Container>
    </section>
  );
}
