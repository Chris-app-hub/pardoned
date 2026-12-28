import Logo from "./Logo";
import { copy, href, type Lang } from "@/lib/copy";
import { CONTACT_EMAIL } from "@/lib/offer";

/** Top bar. `path` is the current page, so the language switch stays on it. */
export function Nav({ lang, path = "" }: { lang: Lang; path?: string }) {
  const t = copy[lang].nav;
  const other: Lang = lang === "en" ? "es" : "en";
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-sand/85 text-ink backdrop-blur-md">
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-5 md:px-8">
        <a href={href(lang)} aria-label={t.home} className="rounded-lg py-2"><Logo /></a>
        <div className="flex items-center gap-1 sm:gap-3">
          <a
            href={`${href(lang)}#business`}
            className="hidden min-h-11 items-center rounded-full px-3 text-[0.9375rem] font-semibold underline-offset-4 hover:underline md:flex"
          >
            {t.business}
          </a>
          <a
            href={href(other, path)}
            hrefLang={other}
            lang={other}
            aria-label={t.otherLabel}
            className="flex min-h-11 items-center rounded-full px-3 text-[0.9375rem] font-semibold underline-offset-4 hover:underline"
          >
            {t.other}
          </a>
          <a
            href={`${href(lang)}#join`}
            aria-label={t.join}
            className="flex min-h-11 items-center rounded-full bg-button px-5 text-[0.9375rem] font-semibold text-white transition-transform hover:scale-[1.03]"
          >
            <span className="sm:hidden">{t.joinShort}</span>
            <span className="hidden sm:inline">{t.join}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = copy[lang].footer;
  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  return (
    <footer className="bg-sand text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-line px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <Logo />
          <p className="mt-2 text-[0.9375rem] text-soft">© {new Date().getFullYear()} PaDonde. {t.made}.</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 text-[0.9375rem]">
          <li><a className={link} href="https://instagram.com/padonde.pr">Instagram</a></li>
          <li><a className={link} href="https://tiktok.com/@PaDondePR">TikTok</a></li>
          <li><a className={link} href={`mailto:${CONTACT_EMAIL}`}>{t.contact}</a></li>
          <li><a className={link} href={href(lang, "/privacy")}>{t.privacy}</a></li>
          <li><a className={link} href={href(lang, "/terms")}>{t.terms}</a></li>
          <li><a className={link} href={href(lang, "/credits")}>{t.credits}</a></li>
        </ul>
      </div>
    </footer>
  );
}
