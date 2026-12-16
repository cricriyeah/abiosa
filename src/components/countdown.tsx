"use client";

/**
 * Days, hours, minutes and seconds until the summit's month opens in La Paz. The clock ticks on
 * the wall clock's own second; only the figure that changed rises into place, on a critically
 * damped spring (none under reduced motion).
 *
 * The build renders the figures for its own minute, and hydration uses that same
 * instant, so the HTML and the first client render agree; the live clock takes over right after.
 */
import { useSyncExternalStore } from "react";

const SECOND = 1000;

// one shared clock, aligned to the wall clock's second
let started = false;
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setTimeout> | undefined;

const nowSecond = () => Math.floor(Date.now() / SECOND) * SECOND;

function schedule() {
  timer = setTimeout(() => {
    listeners.forEach((l) => l());
    schedule();
  }, SECOND - (Date.now() % SECOND) + 8);
}

function subscribe(listener: () => void) {
  started = true;
  listeners.add(listener);
  if (listeners.size === 1) schedule();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) clearTimeout(timer);
  };
}

function split(target: number, now: number) {
  const left = Math.max(0, Math.floor((target - now) / SECOND));
  return {
    d: Math.floor(left / 86_400),
    h: Math.floor((left % 86_400) / 3600),
    m: Math.floor((left % 3600) / 60),
    s: left % 60,
  };
}

const UNITS = [
  ["d", "Días"],
  ["h", "Horas"],
  ["m", "Minutos"],
  ["s", "Segundos"],
] as const;

export function Countdown({ target, serverNow, label }: { target: string; serverNow: number; label: string }) {
  const now = useSyncExternalStore(subscribe, nowSecond, () => serverNow);
  const t = new Date(target).getTime();
  const v = split(t, now);
  // a figure rises only when it changed since the last tick, and never in the hydration render
  const before = started ? split(t, now - SECOND) : v;

  return (
    <div className="countdown" role="timer" aria-label={`${label}: ${v.d} días, ${v.h} horas, ${v.m} minutos`}>
      <p className="countdown__label">{label}</p>
      <div className="countdown__row" aria-hidden="true">
        {UNITS.map(([key, name]) => {
          const text = key === "d" ? String(v[key]) : String(v[key]).padStart(2, "0");
          return (
            <div className="countdown__unit" key={key}>
              <span className="countdown__v">
                <span key={text} className={before[key] !== v[key] ? "is-new" : undefined}>
                  {text}
                </span>
              </span>
              <span className="countdown__k">{name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
