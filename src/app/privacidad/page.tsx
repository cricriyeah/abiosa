import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Cómo usa la Cumbre Vida del Suelo los datos de la lista de espera.",
  alternates: { canonical: "/privacidad/" },
};

// Plain-language notice for the waitlist. The organiser's legal name, address and contact
// must be added by the client before launch (LFPDPPP requires the responsible party's identity).
export default function Privacidad() {
  return (
    <main className="page-plain" id="top">
      <div className="wrap">
        <p><Link className="link" href="/">Volver a la cumbre</Link></p>
        <h1>Aviso de privacidad</h1>
        <p>Este aviso explica qué datos pedimos en la lista de espera de la Cumbre Vida del Suelo 2027 y para qué los usamos.</p>
        <h2>Datos que pedimos</h2>
        <p>Tu nombre, tu correo electrónico, cómo te interesa participar (asistente, empresa o ponente) y, si quieres, tu organización.</p>
        <h2>Para qué los usamos</h2>
        <p>Para avisarte cuando abra la preventa, cuando se anuncie el día exacto y cuando se publique el programa. Si elegiste el perfil de empresa o de ponente, también para contactarte sobre patrocinio o ponencias.</p>
        <h2>Lo que no hacemos</h2>
        <p>No vendemos ni compartimos tus datos con terceros para fines comerciales.</p>
        <h2>Tus derechos</h2>
        <p>Puedes pedir en cualquier momento que corrijamos o borremos tus datos, o darte de baja desde el enlace que incluye cada correo.</p>
      </div>
    </main>
  );
}
