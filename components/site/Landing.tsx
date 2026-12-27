import Image from "next/image";
import { copy, href, type Lang } from "@/lib/copy";
import { places } from "@/lib/places";
import { Footer, Nav } from "./Chrome";
import Motion from "./Motion";
import Phone from "./Phone";
import WaitlistForm from "./WaitlistForm";

const wrap = "mx-auto max-w-6xl px-5 md:px-8";
const h2 = "text-[2.5rem] md:text-[3.5rem]";

function Postcard({ src, name, town, className, tilt }: { src: string; name: string; town: string; className: string; tilt: string }) {
  return (
    <figure
      className={`drift absolute w-28 rounded-2xl md:w-44 bg-sand p-2 pb-3 text-ink shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)] ${className}`}
      style={{ "--r": tilt } as React.CSSProperties}
    >
      <Image src={src} alt="" width={352} height={264} sizes="176px" className="aspect-[4/3] w-full rounded-xl object-cover" />
      <figcaption className="mt-2 px-1 text-[0.875rem] leading-tight">
        <strong className="font-semibold">{name}</strong>
        <span className="block text-soft">{town}</span>
      </figcaption>
    </figure>
  );
}

function PhotoStrip({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 gap-4 pr-4" aria-hidden={hidden || undefined}>
      {places.map((p) => (
        <li key={p.src} className="relative h-56 w-72 shrink-0 overflow-hidden rounded-3xl md:h-72 md:w-96">
          <Image src={p.src} alt={hidden ? "" : `${p.name}, ${p.town}`} fill sizes="(min-width: 768px) 384px, 288px" className="object-cover" />
          <span aria-hidden="true" className="absolute bottom-3 left-3 rounded-full bg-sand px-3 py-1 text-[0.875rem] font-semibold">
            {p.name} <span className="font-normal text-soft">{p.town}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Ticket({ who, big, unit, body, tone }: { who: string; big: string; unit: string; body: string; tone: string }) {
  return (
    <div className={`ticket flex flex-col rounded-3xl p-7 md:p-9 [--cut:calc(100%-10.25rem)] md:[--cut:calc(100%-10.75rem)] ${tone}`} data-reveal>
      <p className="font-semibold">{who}</p>
      <p className="mt-4 flex items-end gap-4 pb-8 font-display font-extrabold tracking-tight">
        <span className="text-[7rem] leading-[0.75] md:text-[9rem]">{big}</span>
        <span className="text-[1.75rem] leading-none md:text-[2.25rem]">{unit}</span>
      </p>
      <p className="mt-auto flex h-[8.5rem] items-center border-t-2 border-dashed border-current/35 text-[1.0625rem]">{body}</p>
    </div>
  );
}

export default function Landing({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const d = t.demos;
  return (
    <>
      <Nav lang={lang} />
      <main id="main">
        {/* Hero */}
        <section id="join" className="overflow-hidden bg-deep text-sand">
          <div className={`${wrap} grid items-center gap-14 pb-20 pt-10 md:grid-cols-[1.15fr_1fr] md:pb-28 md:pt-14`}>
            <div>
              <h1 lang="es" className="rise text-[clamp(3.25rem,8.2vw,5.5rem)] font-extrabold leading-[0.92]">{t.hero.title}</h1>
              <p className="rise mt-4 font-display text-[1.75rem] font-medium leading-tight tracking-tight text-[#8fd7bc] md:text-[2.25rem]" style={{ "--d": "0.12s" } as React.CSSProperties}>
                {t.hero.tagline}
              </p>
              <p className="rise mt-5 max-w-[46ch] text-[1.125rem] text-sand/90" style={{ "--d": "0.22s" } as React.CSSProperties}>{t.hero.body}</p>
              <div className="rise mt-8" style={{ "--d": "0.32s" } as React.CSSProperties}>
                <p className="mb-4 text-[1.125rem] font-semibold">{t.hero.offer}</p>
                <WaitlistForm lang={lang} />
              </div>
            </div>
            <div className="rise relative mx-auto w-full max-w-[420px]" style={{ "--d": "0.25s" } as React.CSSProperties}>
              <Postcard {...places[0]} className="-left-1 top-[46%] z-10 md:-left-20 md:top-16" tilt="-7deg" />
              <Postcard {...places[1]} className="-right-1 bottom-8 z-10 md:-right-14 md:bottom-20" tilt="6deg" />
              <Phone video={`trip-${lang}`} alt={d.items[0].alt} play={d.play} pause={d.pause} className="mx-auto w-[270px] md:w-[290px]" />
            </div>
          </div>
        </section>

        {/* Real places */}
        <section className="py-12 md:py-16">
          <p className={`${wrap} mb-6 font-semibold text-green-text`}>{t.places.label}</p>
          {/* Focusable, so keyboard users can pause it and scroll it */}
          <div className="strip-wrap overflow-hidden" tabIndex={0} role="group" aria-label={t.places.label}>
            <div className="strip flex w-max">
              <PhotoStrip />
              <PhotoStrip hidden />
            </div>
          </div>
        </section>

        {/* The app, working */}
        <section className="pb-20 pt-6 md:pb-28">
          <div className={wrap}>
            <h2 className={h2} data-reveal>{d.title}</h2>
            <p className="mt-4 max-w-[52ch] text-[1.125rem] text-soft" data-reveal>{d.body}</p>
            <div className="relative mt-14">
              <svg
                data-route
                className="route pointer-events-none absolute inset-0 hidden h-full w-full md:block"
                viewBox="0 0 1000 2100"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M230 0 C230 260 230 330 480 420 S 790 640 770 1010 S 640 1330 470 1410 S 230 1560 230 1760"
                  stroke="var(--pd-coral)"
                  strokeWidth="5"
                  strokeDasharray="2 16"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="relative grid gap-20 md:gap-16">
                {d.items.map((item, i) => (
                  <div key={item.id} className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`} data-reveal>
                    <Phone video={`${item.id}-${lang}`} alt={item.alt} play={d.play} pause={d.pause} className="mx-auto w-[260px] md:w-[290px]" />
                    <div className="mx-auto max-w-md rounded-3xl bg-sand md:p-6">
                      <h3 className="text-[1.75rem] md:text-[2.5rem]">{item.title}</h3>
                      <p className="mt-4 text-[1.125rem] text-soft">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Offer */}
        <section className="bg-sand-2 py-20 md:py-28">
          <div className={wrap}>
            <h2 className={`${h2} max-w-[16ch]`} data-reveal>{t.offer.title}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <Ticket {...t.offer.traveler} tone="bg-coral text-ink" />
              <Ticket {...t.offer.business} tone="bg-deep text-sand" />
            </div>
            <p className="mt-6 text-[1.0625rem]">
              {t.offer.fine}{" "}
              <a href={href(lang, "/terms#offer")} className="font-semibold text-green-text underline underline-offset-4">{t.offer.terms}</a>
            </p>
          </div>
        </section>

        {/* Businesses */}
        <section id="business" className="overflow-hidden bg-deep py-20 text-sand md:py-28">
          <div className={`${wrap} grid items-center gap-14 md:grid-cols-2`}>
            <div>
              <h2 className={h2} data-reveal>{t.business.title}</h2>
              <p className="mt-5 max-w-[46ch] text-[1.125rem] text-sand/90" data-reveal>{t.business.body}</p>
              <ul className="mt-6 grid gap-3" data-reveal>
                {t.business.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <svg width="22" height="22" viewBox="0 0 22 22" className="mt-1 shrink-0" aria-hidden="true">
                      <path d="M4 11.5l4.5 4.5L18 6.5" fill="none" stroke="var(--pd-coral)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8" data-reveal>
                <WaitlistForm lang={lang} only="business" submitLabel={t.business.submit} />
              </div>
            </div>
            <figure className="mx-auto w-[270px] md:w-[300px]" data-reveal>
              <div className="rounded-[44px] bg-ink p-2.5">
                <Image src={`/app/place-${lang}.webp`} alt={t.business.alt} width={540} height={1168} sizes="300px" className="w-full rounded-[34px]" />
              </div>
              <figcaption className="mt-4 text-center text-[0.9375rem] text-sand/80">{t.business.caption}</figcaption>
            </figure>
          </div>
        </section>

        {/* Founder */}
        <section className="py-20 md:py-28">
          <figure className={wrap} data-reveal>
            <blockquote className="max-w-[26ch] font-display text-[1.75rem] font-semibold leading-[1.18] tracking-tight md:max-w-[34ch] md:text-[2.5rem]">
              {lang === "en" ? <>&ldquo;{t.founder.quote}&rdquo;</> : <>«{t.founder.quote}»</>}
            </blockquote>
            <figcaption className="mt-8">
              <strong className="font-semibold">{t.founder.name}</strong>
              <span className="block text-soft">{t.founder.role}</span>
            </figcaption>
          </figure>
        </section>

        {/* FAQ */}
        <section id="faq" className="pb-20 md:pb-28">
          <div className={`${wrap} grid gap-10 md:grid-cols-[1fr_2fr]`}>
            <h2 className={h2} data-reveal>{t.faq.title}</h2>
            <div className="border-t-2 border-sand-2">
              {t.faq.items.map((f) => (
                <details key={f.q} className="group border-b-2 border-sand-2">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[1.125rem] font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <svg width="20" height="20" viewBox="0 0 20 20" className="shrink-0 text-green-text transition-transform group-open:rotate-45" aria-hidden="true">
                      <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </summary>
                  <p className="max-w-[60ch] pb-6 text-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Last call */}
        <section className="relative isolate overflow-hidden bg-deep py-24 text-sand md:py-32">
          <Image src="/photos/castillo-san-felipe-del-morro-2.webp" alt="" fill sizes="100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,61,46,0.96)_20%,rgba(11,61,46,0.6)_100%)]" />
          <div className={wrap}>
            <h2 className={h2} data-reveal>{t.final.title}</h2>
            <p className="mb-8 mt-4 text-[1.125rem]" data-reveal>{t.final.body}</p>
            <WaitlistForm lang={lang} />
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      <Motion />
    </>
  );
}
