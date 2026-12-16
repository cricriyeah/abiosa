"use client";

/**
 * The hero's closing band: the isotipo's five contour lines, drawn one after another from the
 * ground up, running flat from the left edge of the screen into the summits on the right, then
 * filled with the full-colour logo's three strata (sage, olive, blue) as translucent layers.
 *
 * The band is laid out in the hero's own pixels: the flat lines keep an even step, the summits are
 * stretched upwards until the highest one reaches its share of the hero's height (--ridge-summit),
 * and the summit sits under the countdown's centre when the countdown stands above it. CSS sets the
 * numbers (registered custom properties in globals.css), this component reads them on resize.
 *
 * Motion (Apple): critically damped spring, once on load, never on scroll; under reduced motion
 * the band is simply there. Without JavaScript the band is drawn for a 1440 x 900 screen.
 */
import { useLayoutEffect, useRef, useState } from "react";

import { INTRO_DONE } from "./intro";
import { RIDGE_GAP, RIDGE_LINES, RIDGE_STEP, RIDGE_SUMMIT_X, RIDGE_X0 } from "./ridge-paths";

type Box = { w: number; h: number; gap: number; base: number; summit: number; logo: number; cx: number };

const FALLBACK: Box = { w: 1440, h: 900, gap: 45, base: 18, summit: 0.6, logo: 0.62, cx: 1040 };
const STRATA = ["sage", "olive", "blue"] as const;
const r1 = (n: number) => Math.round(n * 10) / 10;

/** The four upper lines and the base, in pixels: [x, y] points per line, left to right. */
function layout(b: Box) {
  const n = RIDGE_LINES[0].length;
  const span = (n - 1) * RIDGE_STEP;
  const sx = (b.w * b.logo) / span;
  const ox = b.cx - (RIDGE_SUMMIT_X - RIDGE_X0) * sx;
  const baseY = b.h - b.base;
  const flat = [0, 1, 2, 3].map((k) => baseY - (4 - k) * b.gap);
  // the summit line's height above its own flat level, in logo units
  const top = RIDGE_LINES[0];
  const rise = (top[0] + top[n - 1]) / 2 - Math.min(...top);
  const ky = Math.max(sx, (flat[0] - (1 - b.summit) * b.h) / rise);
  const minGap = b.gap * 0.32;

  const lines = RIDGE_LINES.map((ys, k) => {
    const l0 = ys[0];
    const l1 = ys[n - 1];
    return ys.map((y, i) => {
      const level = l0 + ((l1 - l0) * i) / (n - 1);
      return flat[k] + (y - level) * ky;
    });
  });
  // never let a lower contour climb into the one above it
  for (let k = 3; k >= 0; k--) {
    for (let i = 0; i < n; i++) {
      const below = k === 3 ? baseY : lines[k + 1][i];
      lines[k][i] = Math.min(lines[k][i], below - minGap);
    }
  }
  const xs = Array.from({ length: n }, (_, i) => ox + i * RIDGE_STEP * sx);
  const gapFrom = ox + (RIDGE_GAP.from - RIDGE_X0) * sx;
  const gapTo = ox + (RIDGE_GAP.to - RIDGE_X0) * sx;
  return { lines, xs, baseY, gapFrom, gapTo };
}

function forward(xs: number[], ys: number[], w: number) {
  let d = `M-2 ${r1(ys[0])}`;
  for (let i = 0; i < xs.length; i++) d += `L${r1(xs[i])} ${r1(ys[i])}`;
  return `${d}L${w + 2} ${r1(ys[ys.length - 1])}`;
}

function backward(xs: number[], ys: number[], w: number) {
  let d = `L${w + 2} ${r1(ys[ys.length - 1])}`;
  for (let i = xs.length - 1; i >= 0; i--) d += `L${r1(xs[i])} ${r1(ys[i])}`;
  return `${d}L-2 ${r1(ys[0])}`;
}

function readBox(svg: SVGSVGElement): Box | null {
  const rect = svg.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  const cs = getComputedStyle(svg);
  const num = (name: string, fallback: number) => {
    const v = parseFloat(cs.getPropertyValue(name));
    return Number.isFinite(v) ? v : fallback;
  };
  let cx = rect.width * num("--ridge-x", 0.72);
  // the summit stands under the countdown when the countdown is set above it
  const count = svg.parentElement?.querySelector<HTMLElement>(".countdown");
  if (count && cs.getPropertyValue("--ridge-anchor").trim() === "countdown") {
    const c = count.getBoundingClientRect();
    if (c.width) cx = c.left + c.width / 2 - rect.left;
  }
  return {
    w: rect.width,
    h: rect.height,
    gap: num("--ridge-gap", FALLBACK.gap),
    base: num("--ridge-base", FALLBACK.base),
    summit: num("--ridge-summit", FALLBACK.summit),
    logo: num("--ridge-logo", FALLBACK.logo),
    cx,
  };
}

export function HeroRidge() {
  const ref = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState<Box>(FALLBACK);

  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const measure = () => {
      const next = readBox(svg);
      if (next) setBox(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(svg);
    const count = svg.parentElement?.querySelector(".countdown");
    if (count) ro.observe(count);
    // start the draw on the frame after the measured paths are in place; on a first visit, once the
    // asterisk intro has opened onto the page (so the draw is seen, not spent under the green)
    let raf = 0;
    const start = () => {
      raf = requestAnimationFrame(() => (raf = requestAnimationFrame(() => svg.setAttribute("data-on", ""))));
    };
    const waiting = document.documentElement.classList.contains("intro-on");
    const fallback = waiting ? window.setTimeout(start, 2600) : 0;
    const onDone = () => {
      window.clearTimeout(fallback);
      start();
    };
    if (waiting) window.addEventListener(INTRO_DONE, onDone, { once: true });
    else start();
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener(INTRO_DONE, onDone);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const { lines, xs, baseY, gapFrom, gapTo } = layout(box);
  const { w, h } = box;
  const y = r1(baseY);

  return (
    <svg ref={ref} className="ridge hero__ridge" viewBox={`0 0 ${r1(w)} ${r1(h)}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <g className="ridge__fill">
        {STRATA.map((tone, i) => (
          <path key={tone} className={`ridge__band ridge__band--${tone}`} d={`${forward(xs, lines[i], w)}${backward(xs, lines[i + 1], w)}Z`} />
        ))}
      </g>
      <g className="ridge__lines" fill="none">
        {/* the base line first (the ground), then up to the summit */}
        <path className="ridge__line" style={{ "--i": 0 } as React.CSSProperties} pathLength={1} d={`M-2 ${y}L${r1(gapFrom)} ${y}`} />
        <path className="ridge__line" style={{ "--i": 0 } as React.CSSProperties} pathLength={1} d={`M${r1(gapTo)} ${y}L${r1(w + 2)} ${y}`} />
        {[3, 2, 1, 0].map((k, n) => (
          <path key={k} className="ridge__line" style={{ "--i": n + 1 } as React.CSSProperties} pathLength={1} d={forward(xs, lines[k], w)} />
        ))}
      </g>
    </svg>
  );
}
