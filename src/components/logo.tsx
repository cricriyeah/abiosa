import { FULL_PATHS, FULL_VIEWBOX, LINE_PATHS, LINE_VIEWBOX } from "./logo-paths";

type LogoProps = { title?: string; className?: string };

/** Full-colour isologo, for light grounds. */
export function LogoFull({ title = "Cumbre Vida del Suelo 2027", className = "logo" }: LogoProps) {
  return (
    <svg className={className} viewBox={FULL_VIEWBOX} role="img" aria-label={title}>
      {FULL_PATHS.map((p, i) => (
        <path key={i} fill={p.fill} d={p.d} />
      ))}
    </svg>
  );
}

/** One-colour isologo (lineal version), takes the text colour: white on dark grounds. */
export function LogoLine({ title = "Cumbre Vida del Suelo 2027", className = "logo" }: LogoProps) {
  return (
    <svg className={className} viewBox={LINE_VIEWBOX} role="img" aria-label={title} fill="currentColor">
      {LINE_PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
