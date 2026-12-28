import credits from "@/lib/credits.json";
import { copy, href, type Lang } from "@/lib/copy";
import { legal } from "@/lib/legal";
import { LEGAL_UPDATED } from "@/lib/offer";
import BackLink from "./BackLink";
import { Footer, Nav } from "./Chrome";

function Page({ lang, path, title, children }: { lang: Lang; path: string; title: string; children: React.ReactNode }) {
  return (
    <>
      <Nav lang={lang} path={path} />
      <main id="main" className="mx-auto max-w-[44rem] px-5 py-14 md:py-20">
        <h1 className="text-[2.5rem] md:text-[3.5rem]">{title}</h1>
        {children}
        <p className="mt-14">
          <BackLink lang={lang} />
        </p>
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function LegalPage({ lang, kind }: { lang: Lang; kind: "privacy" | "terms" }) {
  const doc = legal[kind][lang];
  return (
    <Page lang={lang} path={`/${kind}`} title={doc.title}>
      <p className="mt-3 text-soft">{copy[lang].legal.updated}: {LEGAL_UPDATED[lang]}</p>
      <p className="mt-6 text-[1.25rem] leading-normal">{doc.intro}</p>
      {doc.sections.map((s) => (
        <section key={s.heading} id={s.id} className="mt-10">
          <h2 className="text-[1.5rem]">{s.heading}</h2>
          {s.body.map((p) => <p key={p} className="mt-3">{p}</p>)}
        </section>
      ))}
    </Page>
  );
}

export function CreditsPage({ lang }: { lang: Lang }) {
  const t = copy[lang].creditsPage;
  return (
    <Page lang={lang} path="/credits" title={t.title}>
      <p className="mt-6 text-[1.125rem]">{t.intro}</p>
      <ul className="mt-8 divide-y-2 divide-sand-2 border-y-2 border-sand-2">
        {credits.map((c) => (
          <li key={c.sourceUrl} className="py-4">
            <a href={c.sourceUrl} target="_blank" rel="noopener" className="font-semibold text-green-text underline underline-offset-4">{c.place}</a>
            <span className="block text-soft">
              {t.by} {c.author}. {c.licenseUrl ? <a href={c.licenseUrl} target="_blank" rel="noopener" className="underline underline-offset-4">{c.license}</a> : c.license}
            </span>
          </li>
        ))}
      </ul>
    </Page>
  );
}

/** For addresses that don't exist. */
export function MissingPage({ lang }: { lang: Lang }) {
  const t = copy[lang].missing;
  return (
    <>
      <Nav lang={lang} />
      <main id="main" className="mx-auto max-w-[44rem] px-5 py-20 md:py-28">
        <h1 className="text-[2.5rem] md:text-[3.5rem]">{t.title}</h1>
        <p className="mt-5 text-[1.125rem] text-soft">{t.body}</p>
        <a href={href(lang)} className="mt-8 inline-flex min-h-13 items-center rounded-full bg-button px-7 font-semibold text-white">{t.home}</a>
      </main>
      <Footer lang={lang} />
    </>
  );
}
