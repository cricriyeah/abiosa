/* eslint-disable @next/next/no-img-element -- the photographs are pre-sized WebP sets from the kit's pipeline */
/*
  type: service (an international summit: people attend, the organiser sells places)
  look: led by the client's brand guide, not by the kit's stock sections. Its devices, each in its place:
        hero photo (aerial forest, as the guide's website mockup) closed by the isotipo's contour lines
        drawn across the fold and filled with its strata (src/components/hero-ridge.tsx); the technical grid with plus marks (cover, chapter pages) on
        the light screens; the "0 1 | E L  L O G O" rule with the olive asterisk heading every section;
        the "+75 %" slide (big figure in a ring over dark soil); photographs cut by the organic wave
        ("El suelo es el comienzo"); numbers set large in AvantGarde as the chapter numerals.
  grounds: light #f4f4f4, ink #19272c, teal #255454 (the guide's 30 % colour)
  motion: Apple springs (globals.css): hero entrance (kit), the contour band draws line by line then fills, the countdown's minute rises, the ring
          fills once when its screen is reached (src/components/ring.tsx), form feedback materialises.
*/
import { LogoLine } from "@/components/logo";
import { Asterisk, SectionRule, Strata, WaveDefs, WaveFrame } from "@/components/brand";
import { Countdown } from "@/components/countdown";
import { HeroRidge } from "@/components/hero-ridge";
import { StatRing } from "@/components/ring";
import { NavMaterial } from "@/components/nav-material";
import { Curtains } from "@/components/curtains";
import { Intro } from "@/components/intro";
import { StrataCut } from "@/components/strata-cut";
import { MAIN_ACTION, SITE_URL, copy, currentMinute, event } from "@/content/site";

const IMG = "/assets/img";

/** srcset from the widths the photo pipeline produced (the base file is the largest). */
function srcSet(name: string, widths: number[], baseWidth?: number) {
  const parts = widths.map((w) => `${IMG}/${name}-${w}.webp ${w}w`);
  if (baseWidth) parts.push(`${IMG}/${name}.webp ${baseWidth}w`);
  return parts.join(", ");
}

const ARROW = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

/** The HTML carries the build's minute; the client clock takes over after hydration. */
function HeroCountdown() {
  return <Countdown target={event.countdownTo} serverNow={currentMinute()} label={event.countdownLabel} />;
}

function EventJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: event.shortName,
        url: SITE_URL,
        logo: `${SITE_URL}/brand/logo-full.svg`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: event.shortName,
        inLanguage: "es-MX",
        publisher: { "@id": `${SITE_URL}/#org` },
      },
      {
        "@type": "Event",
        "@id": `${SITE_URL}/#event`,
        name: event.name,
        description: copy.meta.description,
        url: SITE_URL,
        image: [`${SITE_URL}/opengraph-image`],
        startDate: event.startDate,
        endDate: event.endDate,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        maximumAttendeeCapacity: event.capacity,
        inLanguage: "es",
        location: {
          "@type": "Place",
          name: event.venueName,
          address: {
            "@type": "PostalAddress",
            addressLocality: event.city,
            addressRegion: event.region,
            addressCountry: "MX",
          },
        },
        organizer: { "@id": `${SITE_URL}/#org` },
        audience: {
          "@type": "Audience",
          audienceType: "Agrónomos, biólogos, agroecólogos, productores y empresas del sector agroalimentario",
        },
        about: copy.axes.items.map((a) => ({ "@type": "Thing", name: a.name })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: copy.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // JSON from our own constants; "<" escaped so no string can close the tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const pad2 = (i: number) => String(i + 1).padStart(2, "0");

export default function Home() {
  const { hero, statement, why, axes, audience, faq, roadmap, waitlist, footer } = copy;
  const year = 2026;

  return (
    <>
      <EventJsonLd />
      <WaveDefs />
      <NavMaterial />
      <Curtains />
      <Intro />
      <StrataCut />

      <header className="nav nav--centre nav--glass ground-inverse" suppressHydrationWarning>
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Saltar al contenido
          </a>
          <a className="nav__logo" href="#top" aria-label="Cumbre Vida del Suelo 2027, inicio">
            <LogoLine title="Cumbre Vida del Suelo 2027" />
          </a>
          <nav className="nav__links" aria-label="Principal">
            {copy.nav.map((item) => (
              <div className="nav__item" key={item.href}>
                <a className="nav__link" href={item.href}>
                  {item.label}
                </a>
              </div>
            ))}
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#lista" aria-label={MAIN_ACTION}>
              <span className="cta-long">{MAIN_ACTION}</span>
              <span className="cta-short" aria-hidden="true">
                Unirme a la lista
              </span>
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO: the guide's website mockup. Aerial forest, the white contour isotipo, the strata rising at the fold */}
        <section className="hero hero--photo hero--brand" data-enter data-box="none" data-tone="dark" data-calm="left" aria-labelledby="hero-h" suppressHydrationWarning>
          <picture className="hero__bg" data-phone-fill>
            <source media="(max-width: 639px)" srcSet={`${IMG}/photo-f150973498-780x975.webp 780w`} sizes="100vw" />
            <img
              src={`${IMG}/photo-f150973498-1600.webp`}
              srcSet={srcSet("photo-f150973498", [500, 960, 1600])}
              sizes="100vw"
              width={1600}
              height={1199}
              alt={hero.imageAlt}
              fetchPriority="high"
              decoding="async"
              data-source="stand-in"
              data-subject="bosque visto desde el aire"
            />
          </picture>
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__text">
                <h1 id="hero-h" suppressHydrationWarning>
                  {hero.title}
                </h1>
                <p className="hero__lead" suppressHydrationWarning>
                  {hero.lead}
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#lista">
                    {MAIN_ACTION}
                    {ARROW}
                  </a>
                  <a className="btn btn--secondary" href="#ejes">
                    {hero.secondary}
                  </a>
                </div>
              </div>
              <HeroCountdown />
            </div>
          </div>
          <HeroRidge />
        </section>

        {/* PROBLEM: the "+75 %" slide. The figure in its ring over dark soil */}
        <section className="section ground-inverse problem" id="problema" aria-labelledby="problema-h">
          <img
            className="layer problem__soil"
            src={`${IMG}/photo-f184874496-960.webp`}
            srcSet={srcSet("photo-f184874496", [500, 960])}
            sizes="(max-width: 639px) 250vw, 100vw"
            width={960}
            height={640}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            data-source="stand-in"
            data-subject="perfil de suelo vivo"
          />
          <div className="wrap">
            <SectionRule n="01">{statement.label}</SectionRule>
            <div className="grid problem__grid">
              <div className="span-6 problem__figure">
                <StatRing value={Number(statement.stat)} />
              </div>
              <div className="span-5 start-8 problem__text">
                <h2 id="problema-h">
                  {statement.statLead} <strong>{statement.statStrong}</strong>
                </h2>
                <p className="t-lead">{statement.text}</p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY: the idea, the format as chapter numerals, the hands in the wave frame */}
        <section className="section tgrid" id="por-que" aria-labelledby="por-que-h">
          <div className="wrap">
            <SectionRule n="02">{why.label}</SectionRule>
            <div className="grid why__grid">
              <div className="span-6 why__text">
                <div className="section-head">
                  <h2 id="por-que-h">{why.title}</h2>
                  <p className="t-lead">{why.lead}</p>
                </div>
                <ul className="numerals">
                  {why.rows.map((r) => (
                    <li key={r.name}>
                      <span className="numerals__value">{r.value}</span>
                      <span className="numerals__name">{r.name}</span>
                      <span className="numerals__note">{r.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <WaveFrame side="l" className="span-6 start-7 why__photo">
                <img
                  src={`${IMG}/photo-f68793341-960.webp`}
                  srcSet={srcSet("photo-f68793341", [500, 960, 1280], 1920)}
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  width={1920}
                  height={1280}
                  alt={hero.handsAlt}
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="manos con suelo vivo"
                />
              </WaveFrame>
            </div>
          </div>
        </section>

        {/* AXES: two screens on the teal ground, five numbered chapters */}
        <section className="section g2 ground-inverse ground-teal" id="ejes" aria-labelledby="ejes-h">
          <div className="wrap">
            <div className="group">
              <SectionRule n="03">{axes.label}</SectionRule>
              <div className="section-head section-head--split axes__head">
                <h2 id="ejes-h">
                  {axes.title} <span className="muted">{axes.muted}</span>
                </h2>
              </div>
              <ol className="axes">
                {axes.items.slice(0, 2).map((a, i) => (
                  <AxisRow key={a.name} a={a} n={pad2(i)} />
                ))}
              </ol>
            </div>
            <div className="group">
              <ol className="axes" start={3}>
                {axes.items.slice(2).map((a, i) => (
                  <AxisRow key={a.name} a={a} n={pad2(i + 2)} />
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* AUDIENCE: the field day in the wave frame, three kinds of people */}
        <section className="section" id="publico" aria-labelledby="publico-h">
          <div className="wrap">
            <SectionRule n="04">{audience.label}</SectionRule>
            <div className="grid audience__grid">
              <WaveFrame side="r" className="span-6 audience__photo">
                <img
                  src={`${IMG}/photo-f184848387-960.webp`}
                  srcSet={srcSet("photo-f184848387", [500, 960])}
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  width={960}
                  height={640}
                  alt={audience.imageAlt}
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="día de campo alrededor de una calicata"
                />
              </WaveFrame>
              <div className="span-5 start-8 audience__text">
                <div className="section-head">
                  <h2 id="publico-h">{audience.title}</h2>
                  <p className="t-lead">{audience.lead}</p>
                </div>
                <ul className="who">
                  {audience.rows.map((r) => (
                    <li key={r.name}>
                      <Asterisk className="asterisk who__mark" />
                      <span className="who__name">{r.name}</span>
                      <span className="who__note">{r.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ: on the technical grid, every answer open */}
        <section className="section tgrid" id="preguntas" aria-labelledby="preguntas-h">
          <div className="wrap">
            <SectionRule n="05">{faq.label}</SectionRule>
            <div className="grid">
              <div className="span-4">
                <div className="section-head">
                  <h2 id="preguntas-h">{faq.title}</h2>
                  <p className="t-lead">{faq.lead}</p>
                </div>
              </div>
              <div className="faq faq--numbered span-7 start-6">
                {faq.items.map((f, i) => (
                  <div className="faq__item" key={f.q}>
                    <span className="faq__n" aria-hidden="true">
                      {pad2(i)}
                    </span>
                    <h3>{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CALENDAR: the road to December 2027 as a line with five stations */}
        <section className="section ground-inverse tgrid tgrid--dark" id="calendario" aria-labelledby="calendario-h">
          <div className="wrap">
            <SectionRule n="06">{roadmap.label}</SectionRule>
            <div className="grid road__grid">
            <div className="span-4 section-head">
              <h2 id="calendario-h">{roadmap.title}</h2>
              <p className="t-lead">{roadmap.lead}</p>
            </div>
            <ol className="road span-7 start-6">
              {roadmap.rows.map((r) => {
                const live = "live" in r && r.live;
                return (
                  <li className={live ? "road__stop road__stop--live" : "road__stop"} key={r.name}>
                    <span className="road__dot" aria-hidden="true" />
                    <span className="road__status">{r.value}</span>
                    <span className="road__name">{r.name}</span>
                    <span className="road__note">{r.note}</span>
                  </li>
                );
              })}
              <li className="road__stop road__stop--end">
                <Asterisk className="asterisk road__mark" />
                <span className="road__status">{event.dateLabel}</span>
                <span className="road__name">La cumbre</span>
                <span className="road__note">Dos días, {event.hoursLabel.toLowerCase()}</span>
              </li>
            </ol>
            </div>
          </div>
        </section>

        {/* WAITLIST: the page's one task, on teal over the producers' field */}
        <section className="section ground-inverse ground-teal waitlist" id="lista" aria-labelledby="lista-h">
          <img
            className="layer waitlist__field"
            src={`${IMG}/photo-f65875278-960.webp`}
            srcSet={srcSet("photo-f65875278", [500, 960], 1280)}
            sizes="(max-width: 639px) 330vw, 100vw"
            width={1280}
            height={853}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            data-source="stand-in"
            data-subject="productores en un cultivo de cobertura"
          />
          <div className="wrap">
            <SectionRule n="07">{waitlist.label}</SectionRule>
            <div className="grid">
              <div className="span-5 waitlist__text">
                <div className="section-head">
                  <h2 id="lista-h">{waitlist.title}</h2>
                  <p className="t-lead">{waitlist.lead}</p>
                </div>
                <p className="waitlist__seats">
                  <span className="waitlist__seats-n">{event.capacity}</span>
                  <span>lugares para los dos días</span>
                </p>
                <p className="t-small waitlist__privacy">{waitlist.privacy}</p>
              </div>
              <div className="span-6 start-7">
                <form
                  className="form form--panel ground-base"
                  action="/registro.php"
                  method="post"
                  data-endpoint="/registro.php"
                  data-sent={waitlist.sent}
                  data-sending={waitlist.sending}
                  data-failed={waitlist.failed}
                  data-fix={waitlist.fix}
                  noValidate
                >
                  <div className="field">
                    <label htmlFor="f-name">{waitlist.fields.name.label}</label>
                    <input id="f-name" name="name" type="text" autoComplete="name" required maxLength={120} aria-describedby="f-name-err" />
                    <p className="field__error" id="f-name-err" hidden>
                      {waitlist.fields.name.error}
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">{waitlist.fields.email.label}</label>
                    <input
                      id="f-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      maxLength={200}
                      aria-describedby="f-email-err"
                    />
                    <p className="field__error" id="f-email-err" hidden>
                      {waitlist.fields.email.error}
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-profile">{waitlist.fields.profile.label}</label>
                    <select id="f-profile" name="profile" required defaultValue="" aria-describedby="f-profile-err">
                      <option value="" disabled>
                        {waitlist.fields.profile.placeholder}
                      </option>
                      {waitlist.fields.profile.options.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    <p className="field__error" id="f-profile-err" hidden>
                      {waitlist.fields.profile.error}
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-org">{waitlist.fields.org.label}</label>
                    <input id="f-org" name="organization" type="text" autoComplete="organization" maxLength={160} />
                  </div>
                  {/* honeypot: people never see or fill it */}
                  <div className="hp" aria-hidden="true" style={{ position: "absolute", left: "-10000px" }}>
                    <label htmlFor="f-web">Sitio web</label>
                    <input id="f-web" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div className="btn-row">
                    <button className="btn btn--primary" type="submit">
                      {MAIN_ACTION}
                    </button>
                  </div>
                  <p className="form__status" role="status" data-form-status />
                  <p className="t-small muted">{waitlist.reply}</p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER: the guide's back cover. The line logo, the address set large, the strata closing the page */}
      <footer className="footer closing footer--brand ground-inverse" id="contact">
        <div className="wrap">
          <div className="grid footer__top">
            <div className="span-4 stack-4 footer__brand">
              <a className="nav__logo" href="#top" aria-label="Cumbre Vida del Suelo 2027, volver arriba">
                <LogoLine />
              </a>
              <p className="footer__lede">{footer.lede}</p>
            </div>
            {footer.columns.map((col, i) => (
              <div className={`span-2 footer__col${i === 0 ? " start-9" : ""}`} key={col.title}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="footer__word" aria-hidden="true">
            vida del suelo <Asterisk className="asterisk" /> 2027
          </p>
          <div className="footer__legal">
            <span>
              &copy; {year} {event.shortName} &nbsp; <a href="/privacidad/">Aviso de privacidad</a>
            </span>
            <a className="credits" href="/creditos/">
              Fotografías vía Wikimedia Commons
            </a>
          </div>
        </div>
        <Strata className="strata-band footer__strata" />
      </footer>
    </>
  );
}

type Axis = (typeof copy.axes.items)[number];

function AxisRow({ a, n }: { a: Axis; n: string }) {
  const big = a.w >= 960;
  return (
    <li className="axis">
      <span className="axis__n" aria-hidden="true">
        {n}
      </span>
      <div className="axis__text">
        <h3>{a.name}</h3>
        <p>{a.text}</p>
      </div>
      <div className="axis__photo">
        <img
          src={`${IMG}/${a.img}-${big ? 960 : 500}.webp`}
          srcSet={big ? srcSet(a.img, [500, 960]) : undefined}
          sizes="(max-width: 1023px) 100vw, 520px"
          width={a.w}
          height={a.h}
          alt={a.alt}
          loading="lazy"
          decoding="async"
          data-source="stand-in"
          data-subject={a.name}
        />
      </div>
    </li>
  );
}

