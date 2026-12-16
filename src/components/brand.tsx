/**
 * Graphic devices taken from the Cumbre Vida del Suelo brand guide, drawn as SVG so they stay sharp
 * and take the colour of their ground:
 * - the isotipo's contour lines (line version of the logo, cover and polo mockups)
 * - the asterisk (the mark that sits in the logo and on every page of the guide)
 * - the strata band (the full-colour isotipo's three layers, as the "+75 %" slide closes)
 * - the section rule ("0 1 | E L  L O G O" label, hairline, asterisk), the guide's page header
 * - the wave frame (photographs cut by an organic curve with a light edge, "El suelo es el comienzo")
 */
import type { ReactNode } from "react";

import { LINE_PATHS } from "./logo-paths";

const ISO_PATHS = LINE_PATHS.slice(22, 28);
const ASTERISK_PATH = LINE_PATHS[5];

/** The isotipo's contour lines alone (no wordmark). Decorative. */
export function Contours({ className = "contours" }: { className?: string }) {
  return (
    <svg className={className} viewBox="8 4 143 47" aria-hidden="true" focusable="false" fill="currentColor">
      {ISO_PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/** The brand asterisk. Decorative. */
export function Asterisk({ className = "asterisk" }: { className?: string }) {
  return (
    <svg className={className} viewBox="110.4 88.1 10.4 10.2" aria-hidden="true" focusable="false" fill="currentColor">
      <path d={ASTERISK_PATH} />
    </svg>
  );
}

/**
 * The three strata of the full-colour isotipo (sage, olive, blue) as a band that closes a dark
 * screen, flat on the left and rising into the summit on the right.
 */
export function Strata({ className = "strata-band" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        className="strata-band__sage"
        d="M0 78C360 78 760 80 960 70C1030 66 1070 48 1110 30C1150 12 1190 8 1226 20C1262 32 1290 56 1340 64C1380 70 1416 70 1440 70V120H0Z"
      />
      <path
        className="strata-band__olive"
        d="M0 92C420 92 840 94 1040 86C1110 83 1140 70 1180 58C1220 46 1250 52 1280 66C1320 84 1390 88 1440 88V120H0Z"
      />
      <path
        className="strata-band__blue"
        d="M0 104C460 104 900 106 1090 100C1150 98 1190 88 1226 84C1262 80 1292 92 1330 100C1370 106 1410 106 1440 106V120H0Z"
      />
    </svg>
  );
}

/** The guide's page header: "0 2 | L A  C U M B R E", a hairline, and the asterisk at the far end. */
export function SectionRule({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="rule">
      <p className="rule__label">
        <span className="rule__n">{n}</span>
        <span className="rule__bar" aria-hidden="true">
          |
        </span>
        {children}
      </p>
      <Asterisk className="asterisk rule__mark" />
    </div>
  );
}

/**
 * Clip paths for the wave frames, defined once per page. objectBoundingBox units, so one curve fits any
 * frame size. "wave-l": the organic edge on the left (photo on the right of a split); "wave-r": mirrored.
 */
export const WAVE_L = "M0.16,1 C0.06,0.86 0.02,0.72 0.1,0.58 C0.18,0.44 0.3,0.4 0.3,0.26 C0.3,0.12 0.36,0.02 0.5,0 L1,0 L1,1 Z";
export const WAVE_L_EDGE = "M0.16,1 C0.06,0.86 0.02,0.72 0.1,0.58 C0.18,0.44 0.3,0.4 0.3,0.26 C0.3,0.12 0.36,0.02 0.5,0";
export const WAVE_R = "M0.84,1 C0.94,0.86 0.98,0.72 0.9,0.58 C0.82,0.44 0.7,0.4 0.7,0.26 C0.7,0.12 0.64,0.02 0.5,0 L0,0 L0,1 Z";
export const WAVE_R_EDGE = "M0.84,1 C0.94,0.86 0.98,0.72 0.9,0.58 C0.82,0.44 0.7,0.4 0.7,0.26 C0.7,0.12 0.64,0.02 0.5,0";

/** The edge line, moved a little into the photograph so it never runs past its frame. */
function shiftX(d: string, dx: number) {
  let i = 0;
  return d.replace(/-?\d*\.?\d+/g, (n) => (i++ % 2 === 0 ? (Number(n) + dx).toFixed(3) : n));
}
const EDGE_L = shiftX(WAVE_L_EDGE, 0.03);
const EDGE_R = shiftX(WAVE_R_EDGE, -0.03);

export function WaveDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="wave-l" clipPathUnits="objectBoundingBox">
          <path d={WAVE_L} />
        </clipPath>
        <clipPath id="wave-r" clipPathUnits="objectBoundingBox">
          <path d={WAVE_R} />
        </clipPath>
      </defs>
    </svg>
  );
}

/** A photograph cut by the brand wave, with the light line that follows the cut a few pixels off it. */
export function WaveFrame({ side, className = "", children }: { side: "l" | "r"; className?: string; children: ReactNode }) {
  return (
    <div className={`wave wave--${side} ${className}`.trim()}>
      <div className="wave__clip">{children}</div>
      <svg className="wave__edge" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={side === "l" ? EDGE_L : EDGE_R} />
      </svg>
    </div>
  );
}
