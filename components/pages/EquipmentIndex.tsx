"use client";

import { useEffect, useRef, useState } from "react";

type Item = { id: string; n: string; name: string };

/**
 * /aparatura in-page index: one chip per device, sticky under the header
 * while the device sections scroll past. The chip of the section being read
 * is highlighted (and, on phones, slid into view on the swipeable rail).
 */
export function EquipmentIndex({ items, label }: { items: Item[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const rail = useRef<HTMLUListElement>(null);
  const ids = items.map((i) => i.id).join(",");

  useEffect(() => {
    const sections = ids
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    // A section counts as "being read" when it crosses a thin line ~40% down the screen.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -58% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);

  useEffect(() => {
    const r = rail.current;
    const chip = r?.querySelector<HTMLElement>(`[data-id="${CSS.escape(active)}"]`);
    if (!r || !chip || r.scrollWidth <= r.clientWidth) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    r.scrollTo({ left: chip.offsetLeft - (r.clientWidth - chip.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav aria-label={label} className="sticky top-[var(--header-h)] z-30 border-y border-line bg-bg/95 lg:bg-bg/85 lg:backdrop-blur-xl lg:backdrop-saturate-150">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ul ref={rail} className="rail relative py-3 lg:justify-center">
          {items.map((item) => {
            const current = item.id === active;
            return (
              <li key={item.id} data-id={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={current ? "location" : undefined}
                  className={`press flex min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full px-5 text-[1rem] font-semibold transition-colors duration-300 ${
                    current ? "bg-primary text-on-primary" : "bg-surface text-ink-soft ring-1 ring-line hover:text-ink hover:ring-ink/30"
                  }`}
                >
                  <span className="text-[0.85rem] tabular-nums opacity-70">{item.n}</span>
                  {item.name}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
