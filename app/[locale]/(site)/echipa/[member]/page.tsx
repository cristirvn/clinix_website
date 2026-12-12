import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { TEAM_MEMBERS, TEAM_PROFILE_IDS, isTeamProfileId } from "@/content/team";
import { team as ro } from "@/content/pages/ro/team";
import { team as en } from "@/content/pages/en/team";
import { getTeamBio } from "@/lib/cms";
import { pageMetadata } from "@/components/seo/meta";
import { TeamProfile } from "@/components/pages/TeamProfile";

/**
 * `/echipa/<id>` (`/team/<id>`) — a team member's own page: the video with
 * them, then their description (rewritable from /admin → Echipa). No
 * `dynamicParams = false` (it breaks the revalidation /admin triggers);
 * unknown ids 404.
 */
type Props = { params: Promise<{ locale: string; member: string }> };

const content = (locale: Locale) => (locale === "en" ? en : ro);

export function generateStaticParams() {
  return TEAM_PROFILE_IDS.map((member) => ({ member }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, member } = (await params) as { locale: Locale; member: string };
  if (!isTeamProfileId(member)) return {};
  const p = content(locale).profile.items[member];
  return pageMetadata({ title: p.seo.title, description: p.seo.description, path: `/echipa/${member}`, locale });
}

export default async function TeamMemberPage({ params }: Props) {
  const { locale, member } = (await params) as { locale: Locale; member: string };
  if (!isTeamProfileId(member)) notFound();
  const c = content(locale);
  const copy = c.members.items.find((m) => m.id === member);
  if (!copy) notFound();
  const about = (await getTeamBio(member, locale)) ?? c.profile.items[member].about;
  return (
    <TeamProfile
      locale={locale}
      member={copy}
      meta={TEAM_MEMBERS[member]}
      profile={c.profile.items[member]}
      ui={c.profile}
      focusLabel={c.members.focusLabel}
      about={about}
      cta={c.cta}
    />
  );
}
