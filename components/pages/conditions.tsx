import { ButtonLink, Section } from "@/components/ui/primitives";
import { OpenDetailsOnHash } from "@/components/pages/OpenDetailsOnHash";
import { Reveal } from "@/components/ui/Reveal";
import { L } from "@/components/ui/L";
import type { ConditionItem, ConditionsContent } from "@/content/conditions/types";

/**
 * One condition as a compact list row (plus icon + name). Opening it shows the
 * description, the services that help, then ONE main step (test, or the LP).
 */
function ConditionRow({
  item,
  description,
  ui,
  serviceNames,
}: {
  item: ConditionItem;
  description: string;
  ui: ConditionsContent["ui"];
  serviceNames: Record<string, string>;
}) {
  return (
    <details id={item.id} className="group scroll-mt-28">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 py-4 text-lg font-semibold transition-colors hover:text-accent sm:text-xl [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="relative flex h-8 w-8 flex-none items-center justify-center rounded-full border-2 border-accent text-accent transition-[background-color,transform] duration-300 group-open:rotate-180 group-open:bg-accent group-open:text-on-accent"
        >
          <span className="absolute h-[2px] w-3 bg-current" />
          <span className="absolute h-3 w-[2px] bg-current transition-transform duration-300 group-open:scale-y-0" />
        </span>
        <h2 className="font-[inherit] text-[length:inherit] font-semibold leading-snug tracking-normal">{item.title}</h2>
      </summary>
      <div className="pb-8 pl-12">
        <p className="text-ink-soft">{description}</p>
        {item.services.length > 0 && (
          <div className="mt-5">
            <p className="text-[0.875rem] font-semibold text-accent">{ui.servicesLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {item.services.map((s) => (
                <li key={s}>
                  <L
                    href={`/servicii/${s}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-line bg-bg px-4 text-[0.95rem] font-semibold transition hover:border-primary hover:text-primary"
                  >
                    {serviceNames[s]}
                  </L>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          {item.quiz ? (
            <>
              <ButtonLink href={`/chestionare/${item.quiz}`}>{ui.takeTest}</ButtonLink>
              {item.lp && (
                <ButtonLink href={item.lp} variant="ghost">
                  {ui.lpLink}
                </ButtonLink>
              )}
            </>
          ) : (
            item.lp && <ButtonLink href={item.lp}>{ui.lpPrimary}</ButtonLink>
          )}
        </div>
      </div>
    </details>
  );
}

export function ConditionList({
  content,
  descriptions,
  serviceNames,
}: {
  content: ConditionsContent;
  descriptions: Record<string, string>;
  serviceNames: Record<string, string>;
}) {
  return (
    <Section narrow className="!pt-14 sm:!pt-20">
      <OpenDetailsOnHash />
      <Reveal>
        <div className="h-[3px] rounded-full bg-accent" aria-hidden="true" />
        <div className="divide-y divide-line border-b border-line">
          {content.items.map((item) => (
            <ConditionRow
              key={item.id}
              item={item}
              description={descriptions[item.id]}
              ui={content.ui}
              serviceNames={serviceNames}
            />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

/** "Not sure which one?" → the one-question triage at /evaluare. */
export function NotSureBand({
  content,
  disclaimer,
}: {
  content: { title: string; text: string; button: string };
  disclaimer: string;
}) {
  return (
    <Section narrow className="text-center">
      <h2 className="text-[2.2rem] leading-[1.06] sm:text-[3.2rem]">{content.title}</h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-soft sm:text-xl">{content.text}</p>
      <ButtonLink href="/evaluare" variant="outline" size="lg" className="mt-8">
        {content.button}
      </ButtonLink>
      <p className="mx-auto mt-12 max-w-2xl text-sm text-ink-soft">{disclaimer}</p>
    </Section>
  );
}
