import type { Metadata } from "next";
import { alternatesFor, type Locale } from "@/lib/i18n";
import { equipment as ro } from "@/content/pages/ro/equipment";
import { equipment as en } from "@/content/pages/en/equipment";
import { DEVICE_IDS, DEVICE_MEDIA } from "@/content/pages/equipment";
import { getCms } from "@/lib/cms";
import { withDeviceText } from "@/lib/cms/types";
import { CtaBand, PageHero } from "@/components/pages/shared";
import { DeviceSection, type DeviceView } from "@/components/pages/equipment";
import { EquipmentIndex } from "@/components/pages/EquipmentIndex";

/**
 * `/aparatura` (`/equipment`) — how each device works: a sticky device index,
 * then one section per device (video + photo + steps), then one closing CTA.
 * Videos, photos and (optionally) each device's text come from /admin; empty
 * ones fall back to the content files / "în curând" placeholders.
 */

type Props = { params: Promise<{ locale: string }> };

const content = (locale: Locale) => (locale === "en" ? en : ro);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = content(locale);
  return { title: c.seo.title, description: c.seo.description, alternates: alternatesFor("/aparatura", locale) };
}

export default async function EquipmentPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const c = content(locale);
  const { equipment: overrides } = await getCms();
  const devices: DeviceView[] = DEVICE_IDS.map((id, i) => ({
    id,
    n: String(i + 1).padStart(2, "0"),
    copy: withDeviceText(c.devices[id], overrides[id], locale),
    ...DEVICE_MEDIA[id],
  }));

  return (
    <>
      <PageHero content={c.hero} />
      {/* One wrapper, so the index stays stuck under the header only while the devices scroll past. */}
      <div>
        <EquipmentIndex label={c.labels.index} items={devices.map((d) => ({ id: d.id, n: d.n, name: d.copy.name.split(" · ")[0] }))} />
        {devices.map((d, i) => (
          <DeviceSection key={d.id} device={d} labels={c.labels} locale={locale} index={i} />
        ))}
      </div>
      <CtaBand content={c.cta} />
    </>
  );
}
