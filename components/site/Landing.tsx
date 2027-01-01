import Image from "next/image";
import { copy, href, type Lang } from "@/lib/copy";
import { CONTACT_EMAIL } from "@/lib/offer";
import { Footer, Nav } from "./Chrome";
import Motion from "./Motion";
import Opening from "./Opening";
import PhotoStrip from "./PhotoStrip";
import Plans from "./Plans";
import Scene from "./Scene";
import { AskScreen, GuideScreen, ReelsScreen } from "./Screens";
import WaitlistForm from "./WaitlistForm";

const wrap = "mx-auto max-w-6xl px-5 md:px-8";
const h2 = "text-[2.5rem] md:text-[3.5rem]";

function Ticket({ who, big, unit, body, tone }: { who: string; big: string; unit: string; body: string; tone: string }) {
  return (
    <div className={`ticket flex flex-col rounded-3xl p-7 md:p-9 [--cut:calc(100%-10.25rem)] md:[--cut:calc(100%-10.75rem)] ${tone}`} data-ticket>
      <p className="font-semibold">{who}</p>
      <p className="mt-4 flex items-end gap-4 pb-8 font-display font-extrabold tracking-tight">
        <span className="text-[7rem] leading-[0.75] md:text-[9rem]">{big}</span>
        <span className="text-[1.75rem] leading-none md:text-[2.25rem]">{unit}</span>
      </p>
      <p className="mt-auto flex h-[8.5rem] items-center border-t-2 border-dashed border-current/35 text-[1.0625rem]">{body}</p>
    </div>
  );
}

/** Says one thing to travelers and another to businesses, following the switch in the form of the same [data-join] block. */
function ByWho({ traveler, business }: { traveler: string; business: string }) {
  return (
    <>
      <span className="for-traveler">{traveler}</span>
      <span className="for-business">{business}</span>
    </>
  );
}

export default function Landing({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const d = t.demos;
  return (
    <>
      <Nav lang={lang} />
      <main id="main" className="overflow-x-clip">
        <Opening lang={lang} />

        {/* Join */}
        <section id="join" data-join className="bg-white py-20 md:py-28">
          <div className={`${wrap} grid items-center gap-10 md:grid-cols-2 md:gap-16`}>
            <div>
              <h2 className={h2} data-words>{t.hero.joinTitle}</h2>
              <p className="mt-5 max-w-[42ch] text-[1.125rem] text-soft" data-reveal><ByWho traveler={t.hero.body} business={t.hero.bodyBusiness} /></p>
              <p className="mt-5 inline-block rounded-2xl bg-mint px-4 py-2 font-semibold text-green-text" data-reveal><ByWho traveler={t.hero.offer} business={t.hero.offerBusiness} /></p>
            </div>
            <div className="rounded-3xl bg-sand p-6 md:p-9" data-reveal>
              <WaitlistForm lang={lang} />
            </div>
          </div>
        </section>

        {/* Real places */}
        <section className="py-12 md:py-16">
          <PhotoStrip lang={lang} />
        </section>

        {/* The app, working */}
        <section className="overflow-x-clip pb-20 pt-6 md:pb-28">
          <div className={wrap}>
            <h2 className={`${h2} max-w-[16ch]`} data-words>{d.title}</h2>
            <p className="mt-4 max-w-[58ch] text-[1.125rem] text-soft" data-reveal>{d.body}</p>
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
                  stroke="var(--pd-green)"
                  strokeWidth="5"
                  strokeDasharray="2 16"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="relative grid gap-20 md:gap-16">
                {d.items.map((item, i) => (
                  <div key={item.id} className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${i % 2 ? "" : "md:[&>*:first-child]:order-2"}`}>
                    <div className="relative mx-auto max-w-md bg-sand md:p-6" data-reveal>
                      <h3 className="text-[1.75rem] leading-[1.08] md:text-[2.5rem]">{lang === "en" ? `“${item.quote}”` : `«${item.quote}»`}</h3>
                      <p className="mt-5 text-[1.25rem] font-semibold text-green-text">{item.name}</p>
                      <p className="mt-2 text-[1.125rem] text-soft">{item.body}</p>
                      <p className="mt-4 inline-block rounded-full bg-mint px-3.5 py-1.5 text-[0.9375rem] font-semibold text-green-text">{d.tag}</p>
                    </div>
                    <div data-tilt={i % 2 ? "1" : "-1"} className="mx-auto w-[min(250px,calc((100svh-116px)/2.17))] md:w-[300px]">
                      <Scene alt={item.alt} play={d.play} pause={d.pause} over={item.id === "reels"}>
                        {item.id === "ask" ? <AskScreen lang={lang} /> : item.id === "guide" ? <GuideScreen lang={lang} /> : <ReelsScreen lang={lang} />}
                      </Scene>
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
            <h2 className={`${h2} max-w-[16ch]`} data-words>{t.offer.title}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <Ticket {...t.offer.traveler} tone="bg-button text-white" />
              <Ticket {...t.offer.business} tone="bg-ink text-white" />
            </div>
            <p className="mt-6 text-[1.0625rem]">
              {t.offer.fine}{" "}
              <a href={href(lang, "/terms#offer")} className="font-semibold text-green-text underline underline-offset-4">{t.offer.terms}</a>
              {" · "}
              <a href="#business" className="font-semibold text-green-text underline underline-offset-4">{t.offer.seePlans}</a>
            </p>
          </div>
        </section>

        {/* Businesses */}
        <section id="business" className="overflow-hidden bg-white py-20 md:py-28">
          <div className={wrap}>
            <h2 className={h2} data-words>{t.business.title}</h2>
            <p className="mt-5 max-w-[52ch] text-[1.125rem] text-soft" data-reveal>{t.business.body}</p>
            <Plans lang={lang} />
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
            <h2 className={h2} data-words>{t.faq.title}</h2>
            <div className="border-t-2 border-line">
              {t.faq.items.map((f) => (
                <details key={f.q} className="group border-b-2 border-line">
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

        {/* Contact */}
        <section id="contact" className="bg-white py-20 md:py-28">
          <div className={`${wrap} grid gap-10 md:grid-cols-[1fr_2fr]`}>
            <div>
              <h2 className={h2} data-words>{t.contact.title}</h2>
              <p className="mt-5 max-w-[34ch] text-[1.125rem] text-soft">{t.contact.body}</p>
            </div>
            <div>
              <ul className="grid gap-3">
                {t.contact.items.map((c) => (
                  <li key={c.subject}>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(c.subject)}`}
                      className="group flex min-h-20 items-center justify-between gap-4 rounded-3xl bg-sand px-6 py-5 transition-colors hover:bg-mint"
                    >
                      <span>
                        <span className="block text-[1.25rem] font-semibold leading-tight">{c.title}</span>
                        <span className="mt-1 block text-soft">{c.body}</span>
                      </span>
                      <svg width="22" height="22" viewBox="0 0 22 22" className="shrink-0 text-green-text transition-transform group-hover:translate-x-1" aria-hidden="true">
                        <path d="M4 11h14M12 5l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 px-6 text-soft">
                {t.contact.direct}{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="select-all font-semibold text-green-text underline underline-offset-4">{CONTACT_EMAIL}</a>
              </p>
            </div>
          </div>
        </section>

        {/* Last call */}
        <section className="relative isolate overflow-hidden bg-ink py-24 md:py-32">
          <Image src="/photos/castillo-san-felipe-del-morro-2.webp" alt="" fill sizes="100vw" className="-z-10 object-cover" />
          <div className={wrap}>
            <div data-join className="max-w-xl rounded-3xl bg-white p-6 md:p-10" data-reveal>
              <h2 className={h2}>{t.final.title}</h2>
              <p className="mb-8 mt-4 text-[1.125rem] text-soft"><ByWho traveler={t.final.body} business={t.final.bodyBusiness} /></p>
              <WaitlistForm lang={lang} />
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      <Motion />
    </>
  );
}
