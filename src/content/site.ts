/**
 * Every word on the page and every event fact lives here, so the page can be
 * updated as the date, venue, tickets and programme are confirmed.
 *
 * Facts come from the client's brief ("Levantamiento de información"):
 * - 2 days, 8:00 to 18:00 with 2 hours for lunch (8 hours of programme a day)
 * - 5 thematic axes based on the 5 functions of soil life
 * - capacity: 400 attendees
 * - presale: yes, terms not defined yet
 * - ticket types, prices, company packages and refund policy: not defined yet
 * The year moved to 2027. Venue confirmed: Centro de Convenciones, La Paz, Baja California Sur
 * (official name to confirm with the client). The exact day is still to be announced.
 */

/** NEXT_PUBLIC_SITE_URL wins; on Vercel (client previews) the project's own address; else the final domain. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "https://www.vidadelsuelo.com")
).replace(/\/$/, "");

export const event = {
  name: "Cumbre Vida del Suelo 2027",
  shortName: "Cumbre Vida del Suelo",
  /** Shown on the page while the exact day is not confirmed. */
  dateLabel: "Diciembre de 2027",
  /**
   * schema.org startDate. Replace with the confirmed first day (and set `dateConfirmed`
   * to true) once it is announced.
   */
  startDate: "2027-12-01T08:00:00-07:00",
  /**
   * The hero's countdown runs to the first minute of December in La Paz while the exact day is
   * not announced, and says so in its label. Once the day is set, point it at the first session.
   */
  countdownTo: "2027-12-01T00:00:00-07:00",
  countdownLabel: "Faltan para diciembre de 2027",
  endDate: "2027-12-31T18:00:00-07:00",
  dateConfirmed: false,
  country: "México",
  city: "La Paz",
  region: "Baja California Sur",
  /** La Paz runs on Mexican Pacific time (UTC-7, no daylight saving). */
  venueName: "Centro de Convenciones de La Paz",
  venueLabel: "Centro de Convenciones, La\u00a0Paz",
  capacity: 400,
  hoursLabel: "De 8:00 a 18:00",
  locale: "es_MX",
} as const;

export const MAIN_ACTION = "Unirme a la lista de espera";

export const copy = {
  meta: {
    title: "Cumbre Vida del Suelo 2027: congreso internacional sobre suelos vivos en México",
    description:
      "Dos días sobre biofertilización, bioestimulación, bioprotección, biorremediación y cambio climático. Diciembre de 2027, en La Paz, Baja California Sur. Únete a la lista de preventa.",
  },
  nav: [
    { href: "#ejes", label: "Ejes" },
    { href: "#publico", label: "Público" },
    { href: "#preguntas", label: "Preguntas" },
    { href: "#calendario", label: "Calendario" },
  ],
  hero: {
    notice: `Vida del suelo · ${event.dateLabel} · La Paz, ${event.country}`,
    title: "Cumbre internacional del suelo vivo",
    lead: "Dos días de ponencias para agrónomos, biólogos y productores sobre cómo los microorganismos del suelo nutren, protegen y sanean los cultivos.",
    secondary: "Ver los cinco ejes",
    floatTitle: "La preventa abre primero para la lista de espera",
    imageAlt: "Bosque denso visto desde el aire, atravesado por un camino",
    handsAlt: "Mano con tierra húmeda y una lombriz sobre la palma",
  },
  statement: {
    label: "El problema",
    stat: "70",
    statLead: "de los suelos de México",
    statStrong: "ya está degradado.",
    text: "En el mundo, más de la mitad. Y 9 de cada 10 alimentos que comemos salen del suelo: cuando se degrada, la seguridad alimentaria entra en riesgo.",
  },
  why: {
    label: "La cumbre",
    title: "Conocer el suelo para conservarlo",
    lead: "La cumbre parte de una idea: entender qué hace el suelo vivo es la base para cuidarlo. Por eso reúne a quien lo investiga con quien lo trabaja.",
    rows: [
      { name: "2 días de programa", note: "De 8:00 a 18:00, con dos horas para comer", value: "16 h" },
      { name: "5 ejes temáticos", note: "Uno por cada función del suelo vivo", value: "5" },
      { name: "Aforo para todo el evento", note: "Cupo máximo para los dos días", value: "400" },
    ],
    imageAlt: "Corte de suelo oscuro y húmedo con pasto y raíces en la superficie",
  },
  axes: {
    label: "Programa",
    title: "Cinco ejes de programa.",
    muted: "Cada uno sigue una función del suelo vivo.",
    items: [
      {
        name: "Biofertilización",
        text: "Cómo los microorganismos participan en la fertilización y la nutrición de las plantas.",
        img: "photo-f110010457",
        w: 1280,
        h: 853,
        alt: "Nódulos blancos en las raíces de una planta de cacahuate",
      },
      {
        name: "Bioestimulación",
        text: "La capacidad de los microorganismos para impulsar el crecimiento de los cultivos.",
        img: "photo-f150943830",
        w: 500,
        h: 667,
        alt: "Plántulas recién emergidas en suelo limoso con una lombriz",
      },
      {
        name: "Bioprotección",
        text: "El efecto de la microbiología del suelo en la salud de los cultivos agrícolas.",
        img: "photo-f48210705",
        w: 960,
        h: 722,
        alt: "Cultivo de hojas verdes sanas sobre rastrojo de cobertura",
      },
      {
        name: "Biorremediación",
        text: "Microbiología aplicada al saneamiento de suelos y agroecosistemas contaminados.",
        img: "photo-f106885703",
        w: 1280,
        h: 962,
        alt: "Micorrizas arbusculares vistas al microscopio",
      },
      {
        name: "Vida del suelo y cambio climático",
        text: "Qué le pasa al clima y al ambiente cuando se pierde la biodiversidad bajo tierra.",
        img: "photo-f184874042",
        w: 1280,
        h: 826,
        alt: "Cultivo de cobertura con flores de veza y un abejorro",
      },
    ],
  },
  audience: {
    label: "Público",
    title: "Academia, empresas y campo en la misma sala",
    lead: "Pensada para agrónomos, biólogos, agroecólogos y responsables de decisiones que trabajan en la regeneración de suelos.",
    rows: [
      { name: "Academia", note: "Investigación sobre microbiología y funciones del suelo" },
      { name: "Empresas", note: "Soluciones biológicas para fertilizar, proteger y sanear" },
      { name: "Productores", note: "Quienes llevan ese conocimiento a sus parcelas" },
    ],
    imageAlt: "Técnicos y productores alrededor de una calicata durante un día de campo",
  },
  faq: {
    label: "Preguntas",
    title: "Preguntas frecuentes",
    lead: "Lo que ya está definido y lo que todavía no.",
    items: [
      {
        q: "¿Cuándo y dónde será?",
        a: "En diciembre de 2027, en el Centro de Convenciones de La Paz, Baja California Sur. Anunciaremos el día exacto primero a la lista de espera.",
      },
      {
        q: "¿Cuánto cuesta el boleto?",
        a: "Los tipos de boleto y sus precios aún no están definidos. Habrá preventa, y quienes estén en la lista la conocerán antes.",
      },
      {
        q: "¿Mi empresa puede patrocinar o exponer?",
        a: "Sí, habrá paquetes para empresas. Regístrate con el perfil «Empresa o patrocinio» y te contactaremos cuando estén listos.",
      },
      {
        q: "¿Puedo presentar una investigación?",
        a: "Estamos armando el programa. Elige el perfil «Ponente o investigación» y te avisaremos cuando abramos el proceso para proponer ponencias.",
      },
      {
        q: "¿Cuántas personas pueden asistir?",
        a: "El aforo es de 400 personas para todo el evento.",
      },
    ],
  },
  roadmap: {
    label: "Calendario",
    title: "Calendario hasta diciembre de 2027",
    lead: "Esto es lo que falta por anunciar. Quien está en la lista se entera primero de cada paso.",
    rows: [
      { name: "Lista de espera", note: "Registro para recibir los avisos", value: "Abierta", live: true },
      { name: "Sede", note: "Centro de Convenciones, La Paz", value: "Confirmada", live: true },
      { name: "Día exacto", note: "En diciembre de 2027", value: "Por anunciar" },
      { name: "Programa y ponentes", note: "Organizado en los cinco ejes", value: "En preparación" },
      { name: "Preventa de boletos", note: "Precios y tipos de boleto", value: "Por anunciar" },
      { name: "Paquetes para empresas", note: "Patrocinio y exposición", value: "En preparación" },
    ],
    imageAlt: "Grupo de productores conversando dentro de un cultivo de cobertura al atardecer",
  },
  waitlist: {
    label: "Preventa",
    title: "Lista de espera para la preventa",
    lead: "Te escribimos cuando abra la preventa, cuando anunciemos el día exacto y cuando publiquemos el programa.",
    privacy: "Usamos tu correo solo para avisos de la cumbre. Puedes darte de baja cuando quieras.",
    fields: {
      name: { label: "Nombre", error: "Escribe tu nombre." },
      email: { label: "Correo electrónico", error: "Escribe un correo con @, como nombre@dominio.com." },
      profile: {
        label: "Me interesa como",
        error: "Elige cómo te interesa participar.",
        placeholder: "Elige una opción",
        options: ["Asistente", "Empresa o patrocinio", "Ponente o investigación"],
      },
      org: { label: "Organización (opcional)" },
    },
    sent: "Listo, ya estás en la lista de espera. Te escribiremos cuando abra la preventa.",
    sending: "Enviando",
    failed: "No pudimos enviar tu registro. Tus datos siguen aquí; inténtalo de nuevo.",
    fix: "Revisa {n} campo(s).",
    reply: "Recibirás un correo cada vez que haya una novedad.",
  },
  close: {
    title: "Únete a la lista de espera de la cumbre",
    lead: "La preventa abre primero para la lista. 400 lugares.",
    imageAlt: "Cultivo de maíz en El Progreso, con árboles al fondo",
  },
  footer: {
    lede: "Cumbre internacional sobre la vida del suelo y su impacto en el sector agroalimentario. Diciembre de 2027, en La Paz, Baja California Sur.",
    columns: [
      {
        title: "La cumbre",
        links: [
          { href: "#ejes", label: "Ejes" },
          { href: "#publico", label: "Público" },
          { href: "#calendario", label: "Calendario" },
        ],
      },
      {
        title: "Participar",
        links: [
          { href: "#lista", label: "Lista de espera" },
          { href: "#preguntas", label: "Preguntas" },
        ],
      },
    ],
  },
} as const;

/** Whole days from `now` to the event start (never below 0). */
export function daysToEvent(now: Date = new Date()): number {
  const ms = new Date(event.startDate).getTime() - now.getTime();
  return Math.max(0, Math.ceil(ms / 86_400_000));
}

/** The current minute (ms), for the countdown's server render. */
export function currentMinute(now: Date = new Date()): number {
  return Math.floor(now.getTime() / 60_000) * 60_000;
}
