"use client";

import { useEffect } from "react";

/**
 * Sections as curtains: each section stays pinned (position: sticky) while the next one slides up
 * over it, like a sheet coming up over the screen before it.
 *
 * - A section taller than the screen pins only once its bottom reaches the screen's bottom
 *   (--stick-top = screen height - section height), so nothing of it is ever hidden unread.
 * - Apple's "dim to push back": the covered section darkens 1:1 with the scroll, never on a timer, so
 *   the motion is the reader's own scroll (direct manipulation, nothing to wait for or interrupt).
 *   Only a shade's opacity changes per frame (compositor only).
 * - The incoming sheet carries a soft shadow on its top edge (CSS), deeper because it is large.
 */
export function Curtains() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    if (sections.length < 2) return;

    const shades = sections.slice(0, -1).map((s) => {
      const shade = document.createElement("div");
      shade.className = "curtain__shade";
      shade.setAttribute("aria-hidden", "true");
      s.appendChild(shade);
      return shade;
    });

    let raf = 0;
    const paint = () => {
      raf = 0;
      const vh = window.innerHeight;
      shades.forEach((shade, i) => {
        const top = sections[i + 1].getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, 1 - top / vh));
        shade.style.opacity = (p * 0.55).toFixed(3);
      });
    };
    const measure = () => {
      const vh = window.innerHeight;
      sections.forEach((s) => s.style.setProperty("--stick-top", `${Math.min(0, vh - s.offsetHeight)}px`));
      paint();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    measure();
    const ro = new ResizeObserver(measure);
    sections.forEach((s) => ro.observe(s));
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      shades.forEach((shade) => shade.remove());
    };
  }, []);
  return null;
}
