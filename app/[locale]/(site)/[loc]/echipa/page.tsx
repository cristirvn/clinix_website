import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { LOCATIONS, LOCATION_INFO, isLocationId } from "@/lib/locations";
import { team as ro } from "@/content/pages/ro/team";
import { team as en } from "@/content/pages/en/team";
import { CtaBand, PageHero } from "@/components/pages/shared";
import { TeamGrid, WorkTogether } from "@/components/pages/team";
import { LocationTabs, SyncLocation } from "@/components/layout/Location";
import { pageMetadata } from "@/components/seo/meta";

/** `/<loc>/echipa` (`/london/team`) — the team of one clinic, with a permanent switch to the other clinics. */
type Props = { params: Promise<{ locale: string; loc: string }> };

const content = (locale: Locale) => (locale === "en" ? en : ro);

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ loc }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, loc } = (await params) as { locale: Locale; loc: string };
  if (!isLocationId(loc)) return {};
  const c = content(locale);
  const city = LOCATION_INFO[loc].name[locale];
  return pageMetadata({ title: `${c.seo.title} · ${city}`, description: c.seo.description, path: `/${loc}/echipa`, locale });
}

export default async function TeamPage({ params }: Props) {
  const { locale, loc } = (await params) as { locale: Locale; loc: string };
  if (!isLocationId(loc)) notFound();
  const c = content(locale);
  return (
    <>
      <SyncLocation loc={loc} />
      <PageHero content={c.hero} image="consultCouch" locale={locale} after={<LocationTabs current={loc} page="echipa" />} />
      <TeamGrid content={c.members} locale={locale} loc={loc} />
      <WorkTogether content={c.together} />
      <CtaBand content={c.cta} />
    </>
  );
}
