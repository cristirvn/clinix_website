import { HeroPanel, Section } from "@/components/ui/primitives";
import { Photo } from "@/components/ui/Photo";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Reveal } from "@/components/ui/Reveal";
import { L } from "@/components/ui/L";
import { ArrowIcon } from "@/components/ui/icons";
import { BlurWords } from "@/components/ui/BlurWords";
import { CtaBand } from "@/components/pages/shared";
import type { TeamContent, TeamMemberCopy, TeamProfileCopy } from "@/content/pages/ro/team";
import type { TeamMemberMeta } from "@/content/team";
import type { Locale } from "@/lib/i18n";

/**
 * A team member's own page: who they are (portrait, name, role, areas of
 * work), the video with them, their description under it, one next step.
 */
export function TeamProfile({
  locale,
  member,
  meta,
  profile,
  ui,
  focusLabel,
  about,
  cta,
}: {
  locale: Locale;
  member: TeamMemberCopy;
  meta: TeamMemberMeta;
  profile: TeamProfileCopy;
  ui: TeamContent["profile"];
  focusLabel: string;
  about: string[];
  cta: TeamContent["cta"];
}) {
  return (
    <>
      <HeroPanel>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <L
              href="/echipa"
              className="rise-in group inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-on-dark-soft transition hover:text-on-dark"
            >
              <ArrowIcon size={16} className="rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
              {ui.back}
            </L>
            <h1 className="t-h1 mt-6">
              <BlurWords text={member.name} delay={90} step={60} />
            </h1>
            <p className="t-lead rise-in mt-5 text-accent" style={{ animationDelay: "300ms" }}>
              {member.role}
            </p>
            {member.focus && member.focus.length > 0 && (
              <ul className="rise-in mt-8 flex flex-wrap gap-2" aria-label={focusLabel} style={{ animationDelay: "380ms" }}>
                {member.focus.map((f) => (
                  <li key={f} className="rounded-full bg-on-dark/10 px-3.5 py-1.5 text-[0.9rem] font-semibold text-on-dark ring-1 ring-on-dark/15">
                    {f}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="rise-in mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none" style={{ animationDelay: "240ms" }}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] ring-1 ring-on-dark/15">
              <Photo image={meta.photo} locale={locale} width={900} priority className="hero-settle" />
            </div>
          </div>
        </div>
      </HeroPanel>

      <Section className="!pt-16 sm:!pt-24">
        {meta.video && (
          <Reveal className="mx-auto max-w-4xl">
            <VideoPlayer video={meta.video} title={ui.videoTitle.replace("{name}", member.name)} />
          </Reveal>
        )}
        <div className="mx-auto mt-14 max-w-3xl sm:mt-20">
          <h2 className="t-h2">{ui.aboutTitle.replace("{name}", profile.firstName)}</h2>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-soft sm:text-xl">
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand content={{ ...cta, primary: profile.cta, secondary: undefined }} />
    </>
  );
}
