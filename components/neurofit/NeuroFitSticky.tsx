"use client";

import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/primitives";
import { useApply } from "@/components/neurofit/NeuroFitApply";

/**
 * Phone-only bottom bar with the one action ("Aplică"). Appears once the
 * hero's own button has scrolled away and hides while the closing band
 * (which has the same button) is on screen.
 */
export function NeuroFitSticky({ label, heroId, finalId }: { label: string; heroId: string; finalId: string }) {
  const open = useApply();
  const [pastHero, setPastHero] = useState(false);
  const [finalVisible, setFinalVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const fin = document.getElementById(finalId);
    const ioHero = hero ? new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0)) : null;
    const ioFinal = fin ? new IntersectionObserver(([e]) => setFinalVisible(e.isIntersecting), { threshold: 0.1 }) : null;
    if (hero) ioHero?.observe(hero);
    if (fin) ioFinal?.observe(fin);
    return () => {
      ioHero?.disconnect();
      ioFinal?.disconnect();
    };
  }, [heroId, finalId]);

  const show = pastHero && !finalVisible;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 sm:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <button type="button" tabIndex={show ? 0 : -1} onClick={() => open()} className={buttonClass("cta", "lg", "w-full")} aria-haspopup="dialog">
        {label}
      </button>
    </div>
  );
}
