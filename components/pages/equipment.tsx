import { Container, keepHyphenated } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Photo } from "@/components/ui/Photo";
import { L } from "@/components/ui/L";
import { ArrowIcon } from "@/components/ui/icons";
import type { ImageKey, VideoKey } from "@/content/media";
import type { DeviceCopy, DeviceId, EquipmentContent } from "@/content/pages/equipment";
import type { Locale } from "@/lib/i18n";

export interface DeviceView {
  id: DeviceId;
  /** "01" … "06". */
  n: string;
  copy: DeviceCopy;
  video: VideoKey;
  image: ImageKey;
}

/**
 * One device, as a calm catalogue entry: number + kind, the name and one line;
 * then the video with the photo beside it; then how a session goes (numbered
 * steps) next to a quiet card with what you feel, how long it takes and the
 * device used. The single next step is the link to the device's service page.
 * Sections alternate background, and the media flips side, for rhythm.
 */
export function DeviceSection({
  device,
  labels,
  locale,
  index,
}: {
  device: DeviceView;
  labels: EquipmentContent["labels"];
  locale: Locale;
  index: number;
}) {
  const { id, n, copy } = device;
  const alt = index % 2 === 1;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-tone={alt ? "alt" : "default"}
      className={`${alt ? "bg-bg-alt" : "bg-bg"} scroll-mt-[calc(var(--header-h)+5rem)] py-20 text-ink sm:py-28`}
    >
      <Container>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[0.95rem] font-semibold text-accent">
              <span className="font-display tabular-nums">{n}</span>
              <span aria-hidden="true" className="h-px w-10 bg-current opacity-40" />
              <span>{copy.kind}</span>
            </p>
            <h2 id={`${id}-title`} className="t-h2 mt-4">
              {copy.name}
            </h2>
          </div>
          <p className="t-lead max-w-[62ch] text-ink-soft lg:col-span-5 lg:pb-1">{keepHyphenated(copy.tagline)}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-12 lg:gap-5">
          <Reveal className={`lg:col-span-8 ${alt ? "lg:order-2" : ""}`}>
            <VideoPlayer video={device.video} title={copy.videoTitle} />
          </Reveal>
          <figure className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius)] bg-bg-alt ring-1 ring-line lg:col-span-4 lg:aspect-auto">
            <div className="absolute inset-0">
              <Photo image={device.image} locale={locale} width={900} />
            </div>
          </figure>
        </div>

        <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h3 className="text-2xl sm:text-3xl">{labels.how}</h3>
            <p className="mt-4 max-w-[62ch] text-lg text-ink-soft">{keepHyphenated(copy.intro)}</p>
            <ol className="mt-8 space-y-4">
              {copy.steps.map((step, i) => (
                <li key={`${i}-${step}`} className="grid grid-cols-[2.5rem_1fr] items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-[0.95rem] font-semibold tabular-nums text-primary"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1.5 text-lg">{keepHyphenated(step)}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[var(--radius-media)] border border-line bg-surface p-6 shadow-[var(--shadow-lift)] sm:p-8">
              <h3 className="text-xl sm:text-2xl">{labels.feel}</h3>
              <p className="mt-3 text-lg text-ink-soft">{keepHyphenated(copy.feel)}</p>
              <dl className="mt-6 space-y-4 border-t border-line pt-6">
                <div>
                  <dt className="text-[0.95rem] text-ink-soft">{labels.duration}</dt>
                  <dd className="mt-0.5 text-xl font-semibold">{copy.duration}</dd>
                </div>
                <div>
                  <dt className="text-[0.95rem] text-ink-soft">{labels.model}</dt>
                  <dd className="mt-0.5 text-lg font-semibold">{copy.model}</dd>
                </div>
              </dl>
            </div>
            <L href={`/servicii/${id}`} className="link-draw mt-6 inline-flex min-h-12 items-center gap-2 text-lg font-semibold text-primary">
              {copy.serviceLink}
              <ArrowIcon size={18} />
            </L>
          </div>
        </div>
      </Container>
    </section>
  );
}
