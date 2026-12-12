import { HeroPanel } from "@/components/ui/primitives";
import { BlurWords } from "@/components/ui/BlurWords";
import { LocationCards } from "@/components/layout/Location";
import type { LocationPage } from "@/lib/locations";

/** `/echipa` and `/tarife` without a location: the page title and one card per clinic. */
export function LocationChooserPage({ title, lead, page }: { title: string; lead: string; page: LocationPage }) {
  return (
    <>
      <HeroPanel>
        <div className="max-w-3xl">
          <h1 className="t-h1">
            <BlurWords text={title} delay={90} step={60} />
          </h1>
          <p className="t-lead rise-in mt-6 max-w-[62ch] text-on-dark-soft" style={{ animationDelay: "320ms" }}>
            {lead}
          </p>
        </div>
      </HeroPanel>
      <section className="bg-bg pb-24 pt-10 text-ink sm:pb-32 sm:pt-16">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <LocationCards page={page} />
        </div>
      </section>
    </>
  );
}
