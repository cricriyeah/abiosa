import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Barlow_Semi_Condensed } from "next/font/google";

// Design kit (tasteskill): tokens, grid, sections, buttons, motion layer and the split hero.
// Imported here so Next bundles and minifies them; the brand layer (globals.css) comes last.
import "../../public/assets/system.css";
import "../../public/assets/ui/cards.css";
import "../../public/assets/motion/motion.css";
import "../../public/assets/layout/layout.css";
import "./globals.css";

import { SITE_URL, copy, event } from "@/content/site";

// Titles: AvantGarde in the brand guide. TeX Gyre Adventor is its free (GUST licence) twin.
const display = localFont({
  src: [
    { path: "../fonts/adventor-regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/adventor-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-brand-display",
  display: "swap",
  fallback: ["Century Gothic", "Futura", "system-ui", "sans-serif"],
});

// Body: Akrobat in the brand guide. Barlow Semi Condensed is the closest web face until
// the licensed Akrobat files are added to src/fonts.
const text = Barlow_Semi_Condensed({
  weight: ["400", "500"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-brand-text",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: copy.meta.title,
    template: `%s · ${event.shortName}`,
  },
  description: copy.meta.description,
  applicationName: event.shortName,
  keywords: [
    "vida del suelo",
    "congreso de suelos",
    "cumbre internacional",
    "biofertilización",
    "bioestimulación",
    "bioprotección",
    "biorremediación",
    "suelo y cambio climático",
    "regeneración de suelos",
    "microbiología del suelo",
    "agricultura regenerativa México",
    "evento agroalimentario 2027",
    "congreso La Paz Baja California Sur",
    "Centro de Convenciones La Paz",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: event.locale,
    url: "/",
    siteName: event.shortName,
    title: copy.meta.title,
    description: copy.meta.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Cumbre Vida del Suelo 2027: congreso internacional sobre suelos vivos, diciembre de 2027 en La Paz, Baja California Sur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: copy.meta.title,
    description: copy.meta.description,
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  formatDetection: { telephone: false },
  other: {
    "site-kind": "other",
    "page-type": "service",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#19272c",
};

// The hero waits for the motion layer before its words rise; the 700ms mark shows them if the
// script is late. Runs before the first paint.
// The asterisk intro (src/components/intro.tsx) plays on the first load of a tab session, on the
// home page only, never under reduced motion, and not in headless screenshots (the kit's checks)
// unless the URL asks for it with ?intro.
const bootScript =
  "var d=document.documentElement;d.classList.add('m-enter');" +
  "setTimeout(function(){d.classList.add('m-enter-done')},700);" +
  "try{if(location.pathname==='/'&&(!/HeadlessChrome/.test(navigator.userAgent)||/[?&]intro\\b/.test(location.search))&&!sessionStorage.getItem('cvs-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var w=innerWidth,h=innerHeight,m=Math.min(150,Math.max(88,.12*Math.min(w,h)));d.style.setProperty('--mark',m+'px');d.style.setProperty('--intro-k',(3.6*Math.max(w,h)/m).toFixed(2));d.classList.add('intro-on');sessionStorage.setItem('cvs-intro','1')}}catch(e){}";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      className={`${display.variable} ${text.variable}`}
      data-type="service"
      data-radius="soft"
      data-buttons="tonal"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        {children}
        <script type="module" src="/assets/system.js" defer />
        <script type="module" src="/assets/motion/motion.js" defer />
        <script type="module" src="/assets/layout/layout.js" defer />
      </body>
    </html>
  );
}
