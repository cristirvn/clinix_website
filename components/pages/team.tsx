import { Section, SectionHead } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { L } from "@/components/ui/L";
import { ArrowIcon } from "@/components/ui/icons";
import type { TeamContent } from "@/content/pages/ro/team";
import { TEAM_MEMBERS } from "@/content/team";
import type { Locale } from "@/lib/i18n";
import { LOCATION_INFO, type LocationId } from "@/lib/locations";

/**
 * The team of one clinic. A member with their own page is a link three times
 * over: the photo, the name and "Citește mai mult" (client, Dec 2026).
 */
export function TeamGrid({ content, locale, loc }: { content: TeamContent["members"]; locale: Locale; loc: LocationId }) {
  const members = content.items.filter((m) => TEAM_MEMBERS[m.id].locations.includes(loc));
  return (
    <Section tone="alt">
      <SectionHead title={content.title} lead={content.locationLead.replace("{city}", LOCATION_INFO[loc].name[locale])} stacked />
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
        {members.map((m, i) => {
          const meta = TEAM_MEMBERS[m.id];
          const photo = (
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-surface ring-1 ring-line">
              <Photo image={meta.photo} locale={locale} width={800} className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
            </div>
          );
          return (
            <li key={m.id}>
              <Reveal delay={(i % 3) * 80}>
                {meta.page ? (
                  <L href={meta.page} className="group block rounded-[var(--radius-media)]" aria-label={m.name}>
                    {photo}
                  </L>
                ) : (
                  photo
                )}
                <h3 className="mt-6 text-[1.7rem] leading-tight">
                  {meta.page ? (
                    <L href={meta.page} className="decoration-accent decoration-2 underline-offset-[6px] transition hover:text-primary hover:underline">
                      {m.name}
                    </L>
                  ) : (
                    m.name
                  )}
                </h3>
                <p className="mt-1.5 text-[0.95rem] font-semibold text-accent">{m.role}</p>
                {m.bio && <p className="mt-3 text-ink-soft">{m.bio}</p>}
                {m.focus && m.focus.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={content.focusLabel}>
                    {m.focus.map((f) => (
                      <li key={f} className="rounded-full bg-surface px-3 py-1 text-[0.85rem] font-semibold text-ink-soft ring-1 ring-line">
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                {meta.page && (
                  <L
                    href={meta.page}
                    className="group mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                  >
                    {content.more.replace(/\s*→\s*$/, "")}
                    <ArrowIcon size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </L>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function WorkTogether({ content }: { content: TeamContent["together"] }) {
  return (
    <Section>
      <SectionHead title={content.title} />
      <ul className="grid gap-10 md:grid-cols-3 md:gap-12">
        {content.points.map((p, i) => (
          <li key={p.title} className="border-t border-line pt-6">
            <span aria-hidden="true" className="font-display text-lg text-accent tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-2xl">{p.title}</h3>
            <p className="mt-3 text-lg text-ink-soft">{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
