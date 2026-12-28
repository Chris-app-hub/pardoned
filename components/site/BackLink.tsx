import { copy, href, type Lang } from "@/lib/copy";

/** Goes back to where the person was (lib/place.ts). Without scripts it opens the home page. */
export default function BackLink({ lang, className = "" }: { lang: Lang; className?: string }) {
  return (
    <a
      href={href(lang)}
      data-back
      className={`group inline-flex min-h-11 items-center gap-2 rounded-full bg-white py-2 pl-3.5 pr-5 text-[0.9375rem] font-semibold text-ink ring-1 ring-line transition-colors hover:bg-mint ${className}`}
    >
      <svg width="18" height="18" viewBox="0 0 22 22" className="text-green-text transition-transform group-hover:-translate-x-0.5" aria-hidden="true">
        <path d="M18 11H4M10 5l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {copy[lang].legal.back}
    </a>
  );
}
