"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type AnchorHTMLAttributes, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "@/components/layout/LocaleProvider";
import { ArrowIcon, ChevronIcon, PinIcon } from "@/components/ui/icons";
import { internalizePath, localizePath } from "@/lib/i18n";
import {
  GEO_COOKIE,
  LOCATIONS,
  LOCATION_COOKIE,
  LOCATION_INFO,
  isLocationId,
  isLocationPage,
  locationCookie,
  locationPath,
  parseLocationPath,
  suggestLocation,
  type LocationId,
  type LocationPage,
} from "@/lib/locations";

/*
 * The visitor's clinic, client side. Pages are static, so the server never
 * knows the choice: everything that depends on it reads the `loc` cookie
 * after hydration (server snapshot = null) and updates when it changes.
 */

const EVENT = "clinix:location";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : null;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

const readLocation = (): LocationId | null => {
  const v = readCookie(LOCATION_COOKIE);
  return isLocationId(v) ? v : null;
};

/** The chosen location; null on the server, before hydration and before a choice. */
export function useLocation(): LocationId | null {
  return useSyncExternalStore(subscribe, readLocation, () => null);
}

/** False on the server and during hydration, true after. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

/** Stores the choice and tells every reader on the page. */
export function setLocation(loc: LocationId) {
  document.cookie = locationCookie(loc);
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Where to go after choosing `loc` on the current page: the same page at the
 * new location (`/bucuresti/echipa` → `/londra/echipa`); from a "pick a
 * clinic" page (`/echipa`) to that location's page; anywhere else, stay.
 */
function targetFor(internalPath: string, loc: LocationId): string | null {
  const here = parseLocationPath(internalPath);
  if (here) return here.loc === loc ? null : locationPath(loc, here.page);
  const bare = internalPath.split(/[?#]/)[0].replace(/^\/+|\/+$/g, "");
  if (isLocationPage(bare)) return locationPath(loc, bare);
  return null;
}

function useChoose() {
  const router = useRouter();
  const { locale } = useLocale();
  const pathname = internalizePath(usePathname() ?? "/");
  return (loc: LocationId) => {
    setLocation(loc);
    const target = targetFor(pathname, loc);
    if (target) router.push(localizePath(target, locale));
  };
}

/**
 * On a location page (`/londra/tarife`) the page's own location is the
 * visitor's choice: the header says "Londra" and the next `/echipa` goes there.
 */
export function SyncLocation({ loc }: { loc: LocationId }) {
  useEffect(() => {
    if (readLocation() !== loc) setLocation(loc);
  }, [loc]);
  return null;
}

/**
 * Header selector: "📍 București ▾" (the pin is a line icon). Opens a small
 * panel with every location; choosing keeps the visitor on the same page
 * (the location twin of a location page). The label fades in after
 * hydration, so a returning London visitor never sees "București" flash.
 */
export function LocationSwitch({
  variant = "bar",
  className = "",
}: {
  /** bar: full pill · compact: the city name hides on phones (pin + ▾) · small: the slim desktop top bar. */
  variant?: "bar" | "compact" | "small";
  className?: string;
}) {
  const { locale, dict } = useLocale();
  const pathname = internalizePath(usePathname() ?? "/");
  const chosen = useLocation();
  const hydrated = useHydrated();
  // On the server (static render) the pathname is the internal `/ro/...` one, so the page's own
  // location is only read after hydration — the label is hidden until then anyway.
  const pageLoc = hydrated ? (parseLocationPath(pathname)?.loc ?? null) : null;
  const current = pageLoc ?? chosen;
  const choose = useChoose();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const label = current ? LOCATION_INFO[current].name[locale] : dict.location.choose;

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${dict.location.label}: ${label}`}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1.5 rounded-full border border-current/25 text-sm font-semibold transition hover:border-current/60 ${
          variant === "small" ? "min-h-9 px-3" : "min-h-11 px-3"
        }`}
      >
        <PinIcon size={16} className="flex-none text-primary" />
        <span className={`whitespace-nowrap transition-opacity duration-300 ${hydrated ? "opacity-100" : "opacity-0"} ${variant === "compact" ? "max-sm:sr-only" : ""}`}>
          {label}
        </span>
        <ChevronIcon size={12} className={`flex-none transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div id={panelId} hidden={!open} className="absolute right-0 top-full z-[60] pt-2.5">
        <div className="animate-menu-in w-64 overflow-hidden rounded-[var(--radius-media)] bg-surface p-2 text-ink shadow-[var(--shadow-soft)] ring-1 ring-line">
          <p className="px-3 pb-1.5 pt-2 text-[0.85rem] font-semibold text-ink-soft">{dict.location.menuTitle}</p>
          <ul>
            {LOCATIONS.map((id) => {
              const on = id === current;
              return (
                <li key={id}>
                  <button
                    type="button"
                    aria-current={on ? "true" : undefined}
                    onClick={() => {
                      setOpen(false);
                      choose(id);
                    }}
                    className={`flex min-h-14 w-full items-center gap-3 rounded-[10px] px-3 py-2 text-left transition hover:bg-bg-alt focus-visible:bg-bg-alt ${on ? "bg-bg-alt" : ""}`}
                  >
                    <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-full ${on ? "bg-primary text-on-primary" : "bg-bg-alt text-primary"}`}>
                      <PinIcon size={17} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[1.02rem] font-semibold leading-tight">{LOCATION_INFO[id].name[locale]}</span>
                      <span className="block text-[0.85rem] text-ink-soft">{LOCATION_INFO[id].country[locale]}</span>
                    </span>
                    {on && (
                      <svg width="16" height="16" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="flex-none text-primary">
                        <path d="M2.2 6.4 4.8 9 9.8 3.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** The clinics as a two-way switch (inside the phone menu sheet, where a dropdown would be clipped). */
export function LocationSegment({ onChosen }: { onChosen?: () => void }) {
  const { locale, dict } = useLocale();
  const pathname = internalizePath(usePathname() ?? "/");
  const chosen = useLocation();
  const current = parseLocationPath(pathname)?.loc ?? chosen;
  const choose = useChoose();
  return (
    <div className="flex items-center gap-3">
      <span className="flex flex-none items-center gap-1.5 text-[0.95rem] text-ink-soft">
        <PinIcon size={17} className="text-primary" />
        {dict.location.label}
      </span>
      <div role="group" aria-label={dict.location.menuTitle} className="flex flex-1 gap-1 rounded-full bg-bg-alt p-1 ring-1 ring-line">
        {LOCATIONS.map((id) => {
          const on = id === current;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                choose(id);
                onChosen?.();
              }}
              className={`min-h-10 flex-1 rounded-full px-3 text-[0.98rem] font-semibold transition ${on ? "bg-surface text-ink shadow-[var(--shadow-lift)]" : "text-ink-soft"}`}
            >
              {LOCATION_INFO[id].name[locale]}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** One big tappable card per location (the first-visit chooser and the "pick a clinic" pages). */
export function LocationCards({
  suggested = null,
  onChosen,
  page,
}: {
  suggested?: LocationId | null;
  onChosen?: (loc: LocationId) => void;
  /** Cards link to this page at each location (`/<loc>/<page>`); without it they are buttons. */
  page?: LocationPage;
}) {
  const { locale, dict } = useLocale();
  const choose = useChoose();
  const order = suggested ? [suggested, ...LOCATIONS.filter((l) => l !== suggested)] : [...LOCATIONS];

  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      {order.map((id) => {
        const info = LOCATION_INFO[id];
        const isSuggested = id === suggested;
        // Phone: one compact row per clinic (both fit on a small screen with the text above). Tablet up: a tall card.
        const inner = (
          <span className="flex items-center gap-4 sm:block">
            <span className="flex flex-none items-start justify-between gap-3">
              <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-full sm:h-12 sm:w-12 ${isSuggested ? "bg-primary text-on-primary" : "bg-bg-alt text-primary"}`}>
                <PinIcon size={21} />
              </span>
              {isSuggested && (
                <span className="hidden rounded-full bg-accent/15 px-3 py-1 text-[0.8rem] font-semibold text-accent sm:inline-block">{dict.location.suggested}</span>
              )}
            </span>
            <span className="block min-w-0 flex-1 sm:mt-6">
              <span className="block font-display text-[1.6rem] leading-none tracking-[-0.02em] sm:text-[2.3rem]">{info.name[locale]}</span>
              <span className="mt-1.5 flex items-center justify-between gap-3 text-ink-soft sm:mt-2">
                <span>
                  {info.country[locale]}
                  {isSuggested && <span className="font-semibold text-accent sm:hidden"> · {dict.location.suggested}</span>}
                </span>
                <ArrowIcon size={20} className="hidden flex-none text-primary transition-transform duration-300 group-hover:translate-x-1 sm:block" />
              </span>
            </span>
            <ArrowIcon size={20} className="flex-none text-primary sm:hidden" />
          </span>
        );
        const cls = `press group flex h-full w-full flex-col rounded-[var(--radius-media)] border bg-surface text-left text-ink transition hover:border-primary/60 hover:shadow-[var(--shadow-lift)] p-5 sm:p-7 ${
          isSuggested ? "border-primary/50 ring-1 ring-primary/20" : "border-line"
        }`;
        return (
          <li key={id}>
            {page ? (
              <a
                href={localizePath(locationPath(id, page), locale)}
                className={cls}
                onClick={(e) => {
                  e.preventDefault();
                  onChosen?.(id);
                  choose(id);
                }}
              >
                {inner}
              </a>
            ) : (
              <button
                type="button"
                className={cls}
                onClick={() => {
                  onChosen?.(id);
                  choose(id);
                }}
              >
                {inner}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const DISMISSED = "clinix:location-later";

/**
 * First visit: a calm "Choose your clinic" screen over the page, with every
 * location as a card. The IP country only puts its clinic first ("closest to
 * you") — never a redirect, so Google (crawling from the US) and a visitor
 * on holiday still reach every clinic. Not shown on location pages (the
 * page itself is the choice) nor on "pick a clinic" pages. "Later" hides it
 * for this visit.
 */
export function LocationGate() {
  const { locale, dict } = useLocale();
  const pathname = internalizePath(usePathname() ?? "/");
  const chosen = useLocation();
  const hydrated = useHydrated();
  const ref = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  const titleId = useId();

  const bare = pathname.replace(/^\/+|\/+$/g, "");
  const onLocationPage = Boolean(parseLocationPath(pathname)) || isLocationPage(bare);
  const show = hydrated && ready && !chosen && !onLocationPage;

  // Wait for the page-load curtain (SiteLoader) to lift first.
  useEffect(() => {
    let later = false;
    try {
      later = sessionStorage.getItem(DISMISSED) === "1";
    } catch {}
    if (later) return;
    const t = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (show && !d.open) d.showModal();
    if (!show && d.open) d.close();
  }, [show]);

  const later = () => {
    try {
      sessionStorage.setItem(DISMISSED, "1");
    } catch {}
    setReady(false);
  };

  if (!hydrated) return null;
  const geo = readCookie(GEO_COOKIE);
  const suggested = suggestLocation(geo);
  const country = suggested ? LOCATION_INFO[suggested].country[locale] : null;

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        later();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) later();
      }}
      className="location-gate m-auto max-h-[calc(100dvh-1.25rem)] w-[min(100%-1.25rem,44rem)] max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 text-ink backdrop:bg-dark/60 backdrop:backdrop-blur-[3px]"
    >
      <div className="animate-menu-in rounded-[var(--radius-panel)] bg-bg p-5 shadow-[var(--shadow-float)] ring-1 ring-line sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-[2rem] leading-[1.05] sm:text-[2.6rem]">
            {dict.location.gateTitle}
          </h2>
          <button
            type="button"
            onClick={later}
            aria-label={dict.location.close}
            className="press -mr-1 -mt-1 flex h-11 w-11 flex-none items-center justify-center rounded-full border border-line transition hover:border-ink/40"
          >
            <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1.5 1.5l11 11M12.5 1.5l-11 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <p className="mt-3 max-w-xl text-lg text-ink-soft">
          {country && <span className="font-semibold text-ink">{dict.location.seemsIn.replace("{country}", country)} </span>}
          {dict.location.gateText}
        </p>
        <div className="mt-7 sm:mt-8">
          <LocationCards suggested={suggested} />
        </div>
        <div className="mt-5 text-center">
          <button type="button" onClick={later} className="link-draw min-h-11 py-2 text-base font-semibold text-ink-soft">
            {dict.location.later}
          </button>
        </div>
      </div>
    </dialog>
  );
}

/**
 * The permanent switch on the location pages: "Clinica: [București] [Londra]".
 * Real links (crawlable), and choosing one also stores it.
 */
export function LocationTabs({ current, page }: { current: LocationId; page: LocationPage }) {
  const { locale, dict } = useLocale();
  return (
    <nav aria-label={dict.location.pageSwitch} className="flex flex-wrap items-center gap-3">
      <span className="text-[0.95rem] font-semibold text-on-dark-soft">{dict.location.pageSwitch}</span>
      <ul className="flex flex-wrap gap-1.5 rounded-full bg-on-dark/10 p-1.5 ring-1 ring-on-dark/15">
        {LOCATIONS.map((id) => {
          const on = id === current;
          return (
            <li key={id}>
              <a
                href={localizePath(locationPath(id, page), locale)}
                aria-current={on ? "page" : undefined}
                onClick={() => setLocation(id)}
                className={`flex min-h-11 items-center gap-2 rounded-full px-4 text-[0.98rem] font-semibold transition ${
                  on ? "bg-surface text-ink shadow-[var(--shadow-lift)]" : "text-on-dark hover:bg-on-dark/10"
                }`}
              >
                <PinIcon size={16} className={on ? "text-primary" : "opacity-70"} />
                {LOCATION_INFO[id].name[locale]}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** The chosen location's address (footer, contact page); nothing until hydrated / chosen. */
export function useLocationInfo(fallback: LocationId = "bucuresti") {
  const chosen = useLocation();
  const hydrated = useHydrated();
  return { loc: chosen ?? fallback, info: LOCATION_INFO[chosen ?? fallback], hydrated, chosen };
}

/**
 * Phone + WhatsApp of the chosen clinic (Bucharest until a choice is made).
 * During hydration it is Bucharest's, like the static HTML, then switches.
 */
export function useContact() {
  const chosen = useLocation();
  const i = LOCATION_INFO[chosen ?? "bucuresti"];
  return { phone: i.phone, phoneHref: i.phoneHref, whatsappHref: i.whatsappHref };
}

/** A link to the chosen clinic's phone or WhatsApp, for server components. */
export function ContactLink({
  kind,
  children,
  ...rest
}: { kind: "phone" | "whatsapp"; children: ReactNode } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const c = useContact();
  return kind === "phone" ? (
    <a href={c.phoneHref} {...rest}>
      {children}
    </a>
  ) : (
    <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

/** The chosen clinic's phone number as text. */
export function ContactPhone() {
  return <>{useContact().phone}</>;
}
