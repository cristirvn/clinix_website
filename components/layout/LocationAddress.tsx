"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { useLocationInfo } from "@/components/layout/Location";

/**
 * The address of the clinic the visitor chose (footer, contact page). A
 * location without a street address yet shows "City, Country". Rendered
 * after hydration only (static pages don't know the choice); the line keeps
 * its height meanwhile, so nothing jumps.
 */
export function LocationAddress({ className = "" }: { className?: string }) {
  const { locale } = useLocale();
  const { info, hydrated } = useLocationInfo();
  const text = info.address ?? `${info.name[locale]}, ${info.country[locale]}`;
  if (!hydrated) return <span className={`${className} invisible`} aria-hidden="true">{text}</span>;
  return info.mapsHref ? (
    <a href={info.mapsHref} target="_blank" rel="noopener noreferrer" className={className}>
      {text}
    </a>
  ) : (
    <span className={className}>{text}</span>
  );
}

/** Address + a separate "open in Maps" link (contact page, about page). */
export function LocationAddressWithMap({
  mapLabel,
  addressClass = "",
  linkClass = "",
  separator = null,
}: {
  mapLabel: string;
  addressClass?: string;
  linkClass?: string;
  /** Rendered between the address and the link (e.g. a dot on one line). */
  separator?: ReactNode;
}) {
  const { locale } = useLocale();
  const { info, hydrated } = useLocationInfo();
  const text = info.address ?? `${info.name[locale]}, ${info.country[locale]}`;
  return (
    <span className={hydrated ? "transition-opacity duration-300" : "invisible"}>
      <address className={`not-italic ${addressClass}`}>{text}</address>
      {info.mapsHref && (
        <>
          {separator}
          <a href={info.mapsHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {mapLabel}
          </a>
        </>
      )}
    </span>
  );
}
