"use client";

import { useEffect, useRef } from "react";

/**
 * The brand guide's figure slide: a plus inside a ring, the number beside it. The ring's arc shows
 * the share and fills once, on a critically damped spring, when the figure first comes into view.
 * Without script, or under reduced motion, the arc is simply drawn.
 */
export function StatRing({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("is-armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("is-on");
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const r = 54;
  const c = 2 * Math.PI * r;
  return (
    <div className="stat" ref={ref} role="img" aria-label={`Más del ${value} %`} style={{ ["--arc" as string]: `${(c * value) / 100}`, ["--c" as string]: `${c}` }}>
      <svg className="stat__ring" viewBox="0 0 120 120" aria-hidden="true">
        <circle className="stat__track" cx="60" cy="60" r={r} />
        <circle className="stat__arc" cx="60" cy="60" r={r} />
        <path className="stat__plus" d="M60 42v36M42 60h36" />
      </svg>
      <span className="stat__num" aria-hidden="true">
        {value}
        <span className="stat__pct">%</span>
      </span>
    </div>
  );
}
