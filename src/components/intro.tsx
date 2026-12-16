"use client";

/**
 * First load only (once per tab session, never under reduced motion; the head script decides and
 * sets html.intro-on before the first paint): the brand asterisk, light green on dark green, makes
 * one turn; as the turn settles it becomes a window cut in the green and grows until the page
 * beneath fills the screen.
 *
 * Apple rules this follows:
 * - Continuity: the growth starts while the turn is still settling, so velocity never drops to zero
 *   between the two moves, and the solid mark hands over to the window at the same size and angle.
 * - Perceived speed: the window grows on an exponential curve (ease-in expo), which the eye reads as
 *   a steady approach, the way a zoom toward the camera feels.
 * - Depth: the page settles from 106 % to 100 % as the green opens, as if it came forward to meet you.
 * - Never lock out input: any click, key, wheel or touch skips straight to the page.
 * - Only scale, rotate and opacity animate (compositor), and the CSS ends hidden even without this script.
 */
import { useEffect } from "react";

// the brand asterisk (logo-paths.ts LINE_PATHS[5]), inlined so the intro does not pull the whole logo
const ASTERISK_VIEWBOX = "110.4 88.1 10.4 10.2";
const ASTERISK_D =
  "M114.2 98.1L112.2 97.2L113.9 94.1L110.6 94.4L110.6 92.1L113.9 92.3L112.2 89.3L114.2 88.3L115.7 91.3L117.2 88.3L119.1 89.5L117.3 92.3L120.6 92.0L120.6 94.4L117.2 94.2L119.1 96.9L117.2 98.1L115.7 95.1L114.2 98.1";

export const INTRO_DONE = "cvs:intro-done";

export function Intro() {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-on")) return;
    const ground = document.querySelector<HTMLElement>(".intro__ground");
    let done = false;
    let revealed = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      window.dispatchEvent(new Event(INTRO_DONE));
    };
    const finish = () => {
      if (done) return;
      done = true;
      reveal();
      html.classList.remove("intro-on", "intro-skip");
      cleanup();
    };
    const skip = () => {
      if (done) return;
      html.classList.add("intro-skip");
      reveal();
      window.setTimeout(finish, 260);
    };
    // the CSS clock started at the first paint, before hydration: follow it rather than a timer
    const fade = ground?.getAnimations().find((a) => (a as CSSAnimation).animationName === "intro-fade");
    if (!fade || fade.playState === "finished") {
      const raf = requestAnimationFrame(finish);
      return () => cancelAnimationFrame(raf);
    }
    // the page is in view once the green starts to clear: start what waits for it then
    const onStart = (e: AnimationEvent) => {
      if (e.animationName === "intro-fade") reveal();
    };
    if (Number(fade.currentTime ?? 0) >= 1280) reveal();
    ground?.addEventListener("animationstart", onStart);
    fade.finished.then(finish, finish);
    const safety = window.setTimeout(finish, 6000);
    const opts = { passive: true, once: true } as const;
    window.addEventListener("pointerdown", skip, opts);
    window.addEventListener("keydown", skip, opts);
    window.addEventListener("wheel", skip, opts);
    window.addEventListener("touchmove", skip, opts);

    function cleanup() {
      window.clearTimeout(safety);
      ground?.removeEventListener("animationstart", onStart);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
    }
    return cleanup;
  }, []);

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__ground" />
      <svg className="intro__mark" viewBox={ASTERISK_VIEWBOX} focusable="false">
        <path d={ASTERISK_D} />
      </svg>
    </div>
  );
}
