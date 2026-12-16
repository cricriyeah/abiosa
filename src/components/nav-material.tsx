"use client";

import { useEffect } from "react";

/**
 * Apple's scroll edge effect for the header material: over the hero photograph the bar stays light and
 * see-through; once the next section has slid up under it, the material thickens (more opaque, a soft
 * edge shadow) so the words beneath stay legible. The sections are stacked curtains (the hero stays
 * pinned under them), so this reads the next section's edge rather than the hero leaving the screen.
 * Also turns on :active feedback for touch in iOS Safari (it needs a touchstart listener on the page).
 */
export function NavMaterial() {
  useEffect(() => {
    const onTouch = () => {};
    document.addEventListener("touchstart", onTouch, { passive: true });

    const nav = document.querySelector<HTMLElement>(".nav--glass");
    const next = document.querySelector<HTMLElement>(".hero--brand + section");
    if (!nav || !next) return () => document.removeEventListener("touchstart", onTouch);

    let raf = 0;
    const update = () => {
      raf = 0;
      const navH = nav.getBoundingClientRect().height || 72;
      nav.classList.toggle("is-thick", next.getBoundingClientRect().top <= navH);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("touchstart", onTouch);
    };
  }, []);
  return null;
}
