import { adminConfigured, isAdmin } from "@/lib/cms/auth";
import { readCmsFresh, storageMode } from "@/lib/cms/store";
import { uploadMode } from "@/lib/cms/upload";
import { EMPTY_CMS } from "@/lib/cms/types";
import { getServiceList } from "@/content/services";
import { getTherapistList } from "@/content/therapists";
import { DEVICE_IDS, DEVICE_MEDIA, DEVICE_TEXT_FIELDS, type DeviceCopy, type DeviceTextField } from "@/content/pages/equipment";
import { equipment as equipmentRo } from "@/content/pages/ro/equipment";
import { equipment as equipmentEn } from "@/content/pages/en/equipment";
import { AdminApp, type AdminDevice, type AdminService, type AdminTeamMember } from "@/components/admin/AdminApp";
import { team as teamRo } from "@/content/pages/ro/team";
import { team as teamEn } from "@/content/pages/en/team";
import { TEAM_MEMBERS, isTeamBioId, isTeamProfileId } from "@/content/team";
import { getTherapist } from "@/content/therapists";
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_URL } from "@/content/reviews";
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
  // /admin → Echipa: every member's portrait; the four with their own page also their video and description.
  const pageText = (id: string, locale: "ro" | "en"): string => {
    if (isTeamProfileId(id)) return (locale === "ro" ? teamRo : teamEn).profile.items[id].about.join("\n");
    return getTherapist(locale, id)?.about.paragraphs.join("\n") ?? "";
  };
  const team: AdminTeamMember[] = teamRo.members.items.map((m) => {
    const meta = TEAM_MEMBERS[m.id];
    return {
      id: m.id,
      name: m.name,
      role: m.role,
      photo: meta.photo,
      video: meta.video,
      href: meta.page,
      bio: isTeamBioId(m.id) ? { id: m.id, defaults: { ro: pageText(m.id, "ro"), en: pageText(m.id, "en") } } : null,
    };
  });
  const reviews = GOOGLE_REVIEWS.map((r) => ({ name: r.name, quote: r.quote.ro }));
  return (
    <AdminApp
      initial={data}
      services={services}
      devices={devices}
      team={team}
      reviews={reviews}
      reviewsFallback={GOOGLE_REVIEWS_URL}
      storage={storageMode()}
      uploadMode={uploadMode()}
      loadError={loadError}
    />
  );
}
