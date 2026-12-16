import Link from "next/link";
import type { Metadata } from "next";
import credits from "@/content/photo-credits.json";

export const metadata: Metadata = {
  title: "Créditos de fotografía",
  description: "Autores y licencias de las fotografías usadas en el sitio de la Cumbre Vida del Suelo 2027.",
  alternates: { canonical: "/creditos" },
  robots: { index: false, follow: true },
};

export default function Creditos() {
  return (
    <main className="page-plain" id="top">
      <div className="wrap">
        <p><Link className="link" href="/">Volver a la cumbre</Link></p>
        <h1>Créditos de fotografía</h1>
        <p>Fotografías provisionales de Wikimedia Commons, usadas bajo sus licencias mientras se produce el material propio del evento.</p>
        <ul>
          {credits.map((c) => (
            <li key={c.id}>
              {c.page ? <a className="link" href={c.page} rel="noopener noreferrer">{c.by}</a> : c.by}
              {" · "}
              {c.licenceUrl ? <a className="link" href={c.licenceUrl} rel="license noopener noreferrer">{c.licence}</a> : c.licence}
              {c.source ? ` · ${c.source}` : null}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
