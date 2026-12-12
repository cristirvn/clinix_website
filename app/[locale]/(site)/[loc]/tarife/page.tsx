import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { LOCATIONS, LOCATION_INFO, isLocationId } from "@/lib/locations";
import { pricing as ro } from "@/content/pages/ro/pricing";
import { pricing as en } from "@/content/pages/en/pricing";
import { CtaBand, PageHero } from "@/components/pages/shared";
import { FeaturedOffer, PriceList, PricingFaq } from "@/components/pages/pricing";
import { LocationTabs, SyncLocation } from "@/components/layout/Location";
import { pageMetadata } from "@/components/seo/meta";

/** `/<loc>/tarife` (`/london/pricing`) — one clinic's prices, with a permanent switch to the other clinics. */
type Props = { params: Promise<{ locale: string; loc: string }> };

const content = (locale: Locale) => (locale === "en" ? en : ro);

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ loc }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, loc } = (await params) as { locale: Locale; loc: string };
  if (!isLocationId(loc)) return {};
  const c = content(locale);
  return pageMetadata({
    title: `${c.seo.title} · ${LOCATION_INFO[loc].name[locale]}`,
    description: c.byLocation[loc].seoDescription,
    path: `/${loc}/tarife`,
    locale,
  });
}

export default async function PricingPage({ params }: Props) {
  const { locale, loc } = (await params) as { locale: Locale; loc: string };
  if (!isLocationId(loc)) notFound();
  const c = content(locale);
  const here = c.byLocation[loc];
  return (
    <>
      <SyncLocation loc={loc} />
      <PageHero content={c.hero} after={<LocationTabs current={loc} page="tarife" />} />
      <FeaturedOffer content={c.featured} offer={here.featured} locale={locale} />
      <PriceList content={c.list} items={here.items} />
      <PricingFaq content={c.faq} price={here.faqPrice} />
      <CtaBand content={c.cta} />
    </>
  );
}
