"use client";

/**
 * Jumping to a section (header links, the hero's buttons, the logo): the three strata of the brand
 * (sage, olive, blue: the band that closes the footer) rise one after another over the screen like
 * layers of soil, the page moves to the section while it is covered, the section's rule label
 * ("0 3 | P R O G R A M A") rides in on the blue layer, and the layers carry on up and uncover it.
 *
 * Apple rules this follows:
 * - Spatial consistency: going down the page the layers rise from below and leave by the top; going
 *   up they come down from the top and leave by the bottom (the same sheet, flipped).
 * - Critically damped springs, transform and opacity only (compositor); about 0.8 s end to end.
 * - Never lock out input: a click while the layers are still covering only changes where they land;
 *   a click after that waits for the uncover and runs again.
 * - Under reduced motion the browser's own instant jump is kept.
 * - The URL hash updates and focus moves to the section (keyboard and screen-reader users land
 *   where they asked); the skip link is left alone, it must stay instant.
 */
import { useEffect, useRef } from "react";

const STRATA = [
  {
    tone: "sage",
    d: "M0 78C360 78 760 80 960 70C1030 66 1070 48 1110 30C1150 12 1190 8 1226 20C1262 32 1290 56 1340 64C1380 70 1416 70 1440 70V120H0Z",
  },
  {
    tone: "olive",
    d: "M0 92C420 92 840 94 1040 86C1110 83 1140 70 1180 58C1220 46 1250 52 1280 66C1320 84 1390 88 1440 88V120H0Z",
  },
  {
    tone: "blue",
    d: "M0 104C460 104 900 106 1090 100C1150 98 1190 88 1226 84C1262 80 1292 92 1330 100C1370 106 1410 106 1440 106V120H0Z",
  },
] as const;

const COVER = 340;
const UNCOVER = 400;
const STEP = 55;
const HOLD = 160;
const CAP = 14; // vh: height of each layer's wave edge

/** Where a section sits in the page's flow (the sections are sticky, so their live box can lie). */
function flowTop(el: HTMLElement) {
  const main = document.querySelector("main");
  if (!main) return el.getBoundingClientRect().top + window.scrollY;
  const mainTop = main.getBoundingClientRect().top + window.scrollY;
  if (el === main) return mainTop;
  let y = mainTop;
  for (const s of Array.from(main.children) as HTMLElement[]) {
    if (s === el) return y;
    y += s.offsetHeight;
  }
  return el.getBoundingClientRect().top + window.scrollY;
}

function labelFor(el: HTMLElement) {
  const rule = el.querySelector(".rule__label");
  if (!rule) return { n: "", name: "Inicio" };
  const n = rule.querySelector(".rule__n")?.textContent?.trim() ?? "";
  const name = Array.from(rule.childNodes)
    .filter(
      (c) =>
        !(
          c instanceof HTMLElement &&
          (c.classList.contains("rule__n") || c.classList.contains("rule__bar"))
        ),
    )
    .map((c) => c.textContent)
    .join("")
    .trim();
  return { n, name };
}

export function StrataCut() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = root.current;
    if (!box) return;
    const label = box.querySelector<HTMLElement>(".cut__label");
    if (!label) return;
    const layers = Array.from(box.querySelectorAll<HTMLElement>(".cut__layer"));
    const reduced = () =>
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--spring")
        .trim() || "cubic-bezier(.2,.8,.2,1)";

    let busy = false;
    let jumped = false;
    let target: HTMLElement | null = null;
    let queued: HTMLElement | null = null;

    const setLabel = (el: HTMLElement) => {
      const { n, name } = labelFor(el);
      label.querySelector(".cut__n")!.textContent = n;
      label.querySelector(".cut__bar")!.textContent = n ? "|" : "";
      label.querySelector(".cut__name")!.textContent = name;
    };

    const land = (el: HTMLElement) => {
      window.scrollTo({ top: flowTop(el), behavior: "instant" });
      const id = el.id || "top";
      history.pushState(null, "", `#${id}`);
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    };

    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const run = async (el: HTMLElement) => {
      busy = true;
      jumped = false;
      target = el;
      const down = flowTop(el) >= window.scrollY;
      box.dataset.dir = down ? "down" : "up";
      setLabel(el);
      box.classList.add("is-on");

      const cover = layers.map((l, i) =>
        l.animate(
          [
            { transform: "translateY(100vh)" },
            { transform: `translateY(-${CAP}vh)` },
          ],
          {
            duration: COVER,
            delay: i * STEP,
            easing: ease,
            fill: "forwards",
          },
        ),
      );
      await Promise.all(cover.map((a) => a.finished));

      jumped = true;
      setLabel(target!);
      land(target!);
      await wait(HOLD);

      const uncover = layers.map((l, i) =>
        l.animate(
          [
            { transform: `translateY(-${CAP}vh)` },
            { transform: `translateY(-${100 + 2 * CAP}vh)` },
          ],
          {
            duration: UNCOVER,
            delay: (layers.length - 1 - i) * STEP,
            easing: ease,
            fill: "forwards",
          },
        ),
      );
      await Promise.all(uncover.map((a) => a.finished));

      box.classList.remove("is-on");
      [...cover, ...uncover].forEach((a) => a.cancel());
      busy = false;
      if (queued) {
        const next = queued;
        queued = null;
        if (Math.abs(flowTop(next) - window.scrollY) > 2) run(next);
      }
    };

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!a || a.classList.contains("skip-link")) return;
      const id = decodeURIComponent(a.getAttribute("href")!.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (
        !el ||
        !(el.tagName === "MAIN" || el.parentElement?.tagName === "MAIN")
      )
        return;
      if (reduced()) return; // the browser's own instant jump
      e.preventDefault();
      if (busy) {
        if (!jumped) target = el;
        else queued = el;
        return;
      }
      if (Math.abs(flowTop(el) - window.scrollY) < 2) return;
      run(el);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="cut" ref={root} aria-hidden="true">
      {STRATA.map(({ tone, d }) => (
        <div key={tone} className={`cut__layer cut__layer--${tone}`}>
          <svg
            className="cut__cap"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            focusable="false"
          >
            <path d={d} />
          </svg>
          <div className="cut__body">
            {tone === "blue" && (
              <p className="cut__label">
                <span className="cut__n" />
                <span className="cut__bar" />
                <span className="cut__name" />
              </p>
            )}
          </div>
          <svg
            className="cut__cap cut__cap--end"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            focusable="false"
          >
            <path d={d} />
          </svg>
        </div>
      ))}
    </div>
  );
}
