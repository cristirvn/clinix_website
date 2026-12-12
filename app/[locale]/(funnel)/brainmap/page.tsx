import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { alternatesFor, isLocale } from "@/lib/i18n";
import { getBrainmapPage } from "@/content/brainmap";
import { BrainmapGeneral } from "@/components/lp/BrainmapGeneral";

/**
 * /brainmap — the general BrainMap page (the site's main button), rebuilt
 * from the client's HTML in Dec 2026 (`components/lp/BrainmapGeneral.tsx`).
 * The eight condition LPs keep the original template. Leads → GHL form
 * `brainmap-general`. Indexable.
 */
type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const p = getBrainmapPage(locale);
  return {
    title: { absolute: p.seo.title },
    description: p.seo.description,
    alternates: alternatesFor("/brainmap", locale),
  };
}

export default async function BrainmapPage({ params }: { params: Params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <BrainmapGeneral locale={locale} p={getBrainmapPage(locale)} />;
}
