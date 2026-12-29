import { ButtonLink, Card, CheckItem, Faq, HeroPanel, Section, SectionHead } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { L } from "@/components/ui/L";
import { Photo } from "@/components/ui/Photo";
import { ArrowIcon } from "@/components/ui/icons";
import { BlurWords } from "@/components/ui/BlurWords";
import { SpotRim } from "@/components/ui/PointerSpotlight";
import type { ImageKey } from "@/content/media";
import type { Locale } from "@/lib/i18n";
import type { CSSProperties } from "react";

/** Stand-in photo per service (same as the home cards; shared media live in content/media.ts). */
const SERVICE_IMAGES: Record<string, ImageKey> = {
  brainmap: "scan",
  neurofeedback: "neurofeedback",
  tavns: "tavns",
  tpbm: "tpbm",
  ces: "portrait",
  psihoterapie: "consultCouch",
  psihiatrie: "consultDesk",
  emsella: "emsella",
};
import type { ServiceContent, ServicesIndexContent } from "@/content/services/types";

/**
 * Service page top: title + lead, then the video straight away (the client's "video at the top").
 * `deviceLink`: a quiet text link under the video to the device on /aparatura (device services only).
 */
export function ServiceHero({ service, deviceLink }: { service: ServiceContent; deviceLink?: { href: string; label: string } }) {
  const lines = service.hero.title.split("\n");
  return (
    <HeroPanel narrow>
      {lines.length > 1 ? (
        // Forced lines (client: "on two lines"): from tablet up each line stays whole, its size worked out
        // from the longest line (~0.4em a character in the display face) so it fills the column, never above H1.
        <div className="@container" style={{ "--fit": `min(${(90 / (Math.max(...lines.map((l) => l.length)) * 0.4)).toFixed(2)}cqi, 5.2rem)` } as CSSProperties}>
          <h1 className="t-h1 sm:!text-[length:var(--fit)] sm:!leading-[1.05]">
            {lines.map((line, i) => (
              <span key={line} className="block sm:whitespace-nowrap">
                <BlurWords text={line} delay={90 + i * 240} step={60} />
              </span>
            ))}
          </h1>
        </div>
      ) : (
        <h1 className="t-h1">
          <BlurWords text={service.hero.title} delay={90} step={60} />
        </h1>
      )}
      <p className="rise-in mt-6 max-w-2xl text-lg text-on-dark-soft sm:text-xl" style={{ animationDelay: "180ms" }}>
        {service.hero.lead}
      </p>
      <div className="liquid-glass rise-in mt-10 rounded-[var(--radius-media)] p-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:mt-12" style={{ animationDelay: "260ms" }}>
        <VideoPlayer video={service.video} title={service.hero.videoTitle} />
      </div>
      {service.hero.cta && (
        <div className="rise-in mt-8 flex justify-center sm:mt-10" style={{ animationDelay: "340ms" }}>
          <ButtonLink href={service.hero.cta.href} size="lg" className="whitespace-nowrap max-sm:px-6">
            {service.hero.cta.label}
          </ButtonLink>
        </div>
      )}
      {deviceLink && (
        <p className="rise-in mt-5 text-center sm:mt-6" style={{ animationDelay: "340ms" }}>
          <L href={deviceLink.href} className="link-draw inline-flex min-h-11 items-center gap-2 text-[1.02rem] font-semibold text-on-dark-soft transition-colors hover:text-on-dark">
            {deviceLink.label}
            <ArrowIcon size={16} />
          </L>
        </p>
      )}
    </HeroPanel>
  );
}

export function ServiceWhat({ content }: { content: ServiceContent["what"] }) {
  return (
    <Section narrow>
      <SectionHead title={content.title} />
      <div className="space-y-5 text-lg text-ink-soft sm:text-xl">
        {content.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}

export function ServiceSession({ content }: { content: ServiceContent["session"] }) {
  return (
    <Section tone="alt">
      <SectionHead title={content.title} lead={content.lead} />
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        {/* Same timeline as the home page: numbered stops on a line that fills as you scroll. */}
        <ol className="relative space-y-3 sm:space-y-4">
          <span aria-hidden="true" className="absolute bottom-8 left-[1.4rem] top-8 w-[2px] rounded-full bg-line" />
          <span aria-hidden="true" className="timeline-fill absolute bottom-8 left-[1.4rem] top-8 w-[2px] origin-top rounded-full bg-primary" />
          {content.steps.map((step, i) => (
            <li key={step.title} className="relative">
              <Reveal delay={i * 60} className="grid grid-cols-[2.85rem_1fr] items-start gap-4 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="relative z-10 flex h-[2.85rem] w-[2.85rem] items-center justify-center rounded-full bg-cta text-base font-semibold tabular-nums text-on-cta shadow-[var(--glow-cta)] ring-[5px] ring-bg-alt"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="rounded-[var(--radius-media)] border border-line bg-surface p-5 shadow-[var(--shadow-lift)] sm:p-6">
                  <h3 className="text-xl sm:text-2xl">{step.title}</h3>
                  <p className="mt-2 text-ink-soft">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <Card className="self-start">
          <ul className="space-y-4">
            {content.facts.map((f) => (
              <CheckItem key={f}>{f}</CheckItem>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}

export function ServiceHelps({
  content,
  conditions,
  linkLabel,
}: {
  content: ServiceContent["helps"];
  /** Already resolved for the locale: id + visible title. */
  conditions: Array<{ id: string; title: string }>;
  linkLabel: string;
}) {
  return (
    <Section>
      <SectionHead title={content.title} lead={content.lead} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {conditions.map((c) => (
          <li key={c.id}>
            <L
              href={`/afectiuni-tratate#${c.id}`}
              className="card-hover spotlight group relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-[var(--radius-media)] border border-line bg-surface p-6 shadow-[var(--shadow-lift)]"
            >
              <SpotRim />
              <span className="font-display text-[1.6rem] leading-tight">{c.title}</span>
              <span className="inline-flex items-center gap-2 font-semibold text-primary">
                {linkLabel}
                <ArrowIcon size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </L>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-ink-soft">{content.note}</p>
    </Section>
  );
}

export function ServiceSafety({ content }: { content: ServiceContent["safety"] }) {
  return (
    <Section tone="alt">
      <SectionHead title={content.title} lead={content.lead} />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          {content.pointsTitle && <h3 className="mb-6 text-[1.7rem]">{content.pointsTitle}</h3>}
          <ul className="space-y-4 text-lg">
            {content.points.map((p) => (
              <CheckItem key={p}>{p}</CheckItem>
            ))}
          </ul>
        </div>
        {content.notFor.length > 0 && (
          <div>
            <h3 className="text-[1.7rem]">{content.notTitle}</h3>
            {/* An arrow, not a red X (client): these are directions, not refusals. */}
            <ul className="mt-6 space-y-4 text-lg">
              {content.notFor.map((p) => (
                <li key={p} className="flex gap-3.5">
                  <span aria-hidden="true" className="mt-[0.3rem] flex-none text-accent">
                    <ArrowIcon size={18} />
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}

export function ServiceFaq({ content }: { content: ServiceContent["faq"] }) {
  return (
    <Section narrow>
      <SectionHead title={content.title} />
      <Faq items={content.items} openFirst />
    </Section>
  );
}

/** `/servicii` — one card per service. */
export function ServiceCards({ index, services, locale }: { index: ServicesIndexContent; services: ServiceContent[]; locale: Locale }) {
  return (
    <Section tone="alt">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <li key={s.slug}>
            <Reveal delay={i * 60} className="h-full">
              <L
                href={`/servicii/${s.slug}`}
                className="card-hover spotlight group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-media)] border border-line bg-surface text-ink shadow-[var(--shadow-lift)]"
              >
                <SpotRim />
                {SERVICE_IMAGES[s.slug] && (
                  <div className="relative aspect-[16/10] overflow-hidden bg-bg-alt">
                    <div className="absolute inset-0">
                      <Photo image={SERVICE_IMAGES[s.slug]} locale={locale} width={800} className="zoom-media" />
                    </div>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[0.875rem] font-semibold text-accent">{s.hero.eyebrow}</p>
                  <h2 className="mt-2 text-[2.1rem] leading-none">{s.card.name}</h2>
                  <p className="mt-3 flex-1 text-ink-soft">{s.card.short}</p>
                  <span className="mt-7 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-primary/30 px-5 py-2 font-semibold text-primary transition group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                    {index.cardLink}
                    <ArrowIcon size={16} />
                  </span>
                </div>
              </L>
            </Reveal>
          </li>
        ))}
      </ul>
      {index.elsewhere && (
        <p className="mt-12 text-lg text-ink-soft">
          {index.elsewhere.text}{" "}
          <L
            href={index.elsewhere.link.href}
            className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
          >
            {index.elsewhere.link.label}
          </L>
        </p>
      )}
    </Section>
  );
}
