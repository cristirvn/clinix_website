import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { team as ro } from "@/content/pages/ro/team";
import { team as en } from "@/content/pages/en/team";
import { LocationChooserPage } from "@/components/pages/LocationChooserPage";
import { pageMetadata } from "@/components/seo/meta";

/**
 * `/echipa` without a location. A visitor who already chose a clinic never
 * sees it (`proxy.ts` sends them to `/<loc>/echipa`); everyone else — and
 * search engines — picks a clinic here.
 */
type Props = { params: Promise<{ locale: string }> };

const content = (locale: Locale) => (locale === "en" ? en : ro);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = content(locale);
  return { ...pageMetadata({ title: c.seo.title, description: c.seo.description, path: "/echipa", locale }), robots: { index: false, follow: true } };
}

export default async function TeamChooserPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const c = content(locale);
  return <LocationChooserPage title={c.chooser.title} lead={c.chooser.lead} page="echipa" />;
}
