import { adminConfigured, isAdmin } from "@/lib/cms/auth";
import { readCmsFresh, storageMode } from "@/lib/cms/store";
import { uploadMode } from "@/lib/cms/upload";
import { EMPTY_CMS } from "@/lib/cms/types";
import { getServiceList } from "@/content/services";
import { getTherapistList } from "@/content/therapists";
import { DEVICE_IDS, DEVICE_MEDIA, DEVICE_TEXT_FIELDS, type DeviceCopy, type DeviceTextField } from "@/content/pages/equipment";
import { equipment as equipmentRo } from "@/content/pages/ro/equipment";
import { equipment as equipmentEn } from "@/content/pages/en/equipment";
import { AdminApp, type AdminDevice, type AdminService } from "@/components/admin/AdminApp";
import { LoginForm } from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

/** A device's current site text, as /admin shows it (steps one per line). */
const textOf = (c: DeviceCopy) =>
  Object.fromEntries(DEVICE_TEXT_FIELDS.map((f) => [f, f === "steps" ? c.steps.join("\n") : c[f]])) as Record<DeviceTextField, string>;

/** `/admin` — the clinic's control panel: every video and photo on the site, testimonials, the equipment page. */
export default async function AdminPage() {
  if (!adminConfigured()) {
    return (
      <LoginForm disabledReason="Panoul nu este activat încă: lipsește parola (ADMIN_PASSWORD) în setările serverului." />
    );
  }
  if (!(await isAdmin())) return <LoginForm />;

  let data = EMPTY_CMS;
  let loadError = false;
  try {
    data = await readCmsFresh();
  } catch (err) {
    console.error("[admin]", err);
    loadError = true;
  }
  // Service pages, then each psychotherapist's own page (same controls: its video + its testimonials).
  const services: AdminService[] = [
    ...getServiceList("ro").map((s) => ({
      slug: s.slug,
      name: s.card.name,
      short: s.card.short,
      video: s.video,
      href: `/servicii/${s.slug}`,
      videoTitle: "Video explicativ",
      alwaysShown: s.slug === "psihoterapie",
    })),
    ...getTherapistList("ro").map((t) => ({
      slug: t.slug,
      name: t.name,
      short: `${t.role} · pagina ei`,
      video: t.video,
      href: `/psihoterapeut/${t.slug}`,
      videoTitle: "Video principal (VSL), sus pe pagină",
      alwaysShown: true,
    })),
  ];
  // /aparatura: per device its video, its photo and (optionally) its texts.
  const devices: AdminDevice[] = DEVICE_IDS.map((id) => ({
    id,
    name: equipmentRo.devices[id].name,
    href: `/aparatura#${id}`,
    ...DEVICE_MEDIA[id],
    defaults: { ro: textOf(equipmentRo.devices[id]), en: textOf(equipmentEn.devices[id]) },
  }));
  return (
    <AdminApp initial={data} services={services} devices={devices} storage={storageMode()} uploadMode={uploadMode()} loadError={loadError} />
  );
}
