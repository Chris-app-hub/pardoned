import Image from "next/image";
import { copy, type Lang } from "@/lib/copy";
import { PIN } from "./Logo";

/**
 * Previews of features that are not in the app yet. The page marks them as
 * previews. Creators and ratings are samples, so they never name a real
 * creator or rate a real business.
 */

function Top() {
  return (
    <div className="flex items-center gap-[0.4em] border-b border-line px-[1.1em] pb-[0.6em] pt-[2.9em]">
      <svg viewBox="0 0 48 48" className="size-[1.7em]"><path d={PIN} fill="#1d9e75" /></svg>
      <span className="text-[1.1em] font-bold">PaDonde</span>
    </div>
  );
}

export function AskScreen({ lang }: { lang: Lang }) {
  const t = copy[lang].demos.ask;
  return (
    <div className="screen">
      <div className="flex flex-col">
        <Top />
        <div className="relative flex flex-1 flex-col gap-[0.8em] p-[1.1em]">
          <p className="s1 ml-[2em] rounded-[1.3em] rounded-br-[0.3em] bg-ink px-[1.1em] py-[0.8em] text-white">{t.me}</p>
          <div className="relative">
            <span className="s-dots absolute left-0 top-0 flex gap-[0.3em] rounded-[1.3em] bg-white px-[1.1em] py-[1em]">
              {[0, 1, 2].map((i) => <i key={i} className="size-[0.5em] rounded-full bg-green" />)}
            </span>
            <p className="s3 mr-[1.5em] rounded-[1.3em] rounded-bl-[0.3em] bg-mint px-[1.1em] py-[0.8em] text-green-text">{t.reply}</p>
          </div>
          {t.places.map(([name, kind], i) => (
            <div key={name} className={`s${i + 4} flex items-center gap-[0.7em] rounded-[1.1em] bg-white p-[0.7em]`}>
              <span className="grid size-[2.6em] shrink-0 place-items-center rounded-[0.8em] bg-mint">
                <svg viewBox="0 0 48 48" className="size-[1.7em]"><path d={PIN} fill="#1d9e75" /></svg>
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block font-semibold leading-tight">{name}</strong>
                <span className="block truncate text-[0.85em] text-soft">{kind}</span>
              </span>
              <span className="grid size-[2.3em] shrink-0 place-items-center rounded-full bg-button">
                <svg viewBox="0 0 24 24" className="size-[1.25em]" fill="#fff"><path d="M6 3h3l1.5 4.5L8.5 9a12 12 0 0 0 6.5 6.5l1.5-2L21 15v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" /></svg>
              </span>
            </div>
          ))}
        </div>
        <div className="m-[0.9em] flex items-center justify-between rounded-full bg-white py-[0.6em] pl-[1.2em] pr-[0.6em] text-soft shadow-sm">
          {t.input}
          <span className="grid size-[2.1em] place-items-center rounded-full bg-button">
            <svg viewBox="0 0 20 20" className="size-[1.1em]" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 16V4M5 9l5-5 5 5" /></svg>
          </span>
        </div>
      </div>
    </div>
  );
}

export function GuideScreen({ lang }: { lang: Lang }) {
  const t = copy[lang].demos.guide;
  return (
    <div className="screen">
      <div className="flex flex-col">
        <Top />
        <div className="p-[1.1em]">
          <div className="s1 rounded-[1.3em] bg-button p-[1.1em] text-white">
            <p className="text-[0.85em]">{t.kicker}</p>
            <p className="text-[1.5em] font-bold leading-tight tracking-tight">{t.title}</p>
            <p className="mt-[0.3em] text-[0.88em]">{t.drive}</p>
          </div>
          <div className="relative mt-[1.1em] grid gap-[0.7em]">
            <span className="s-line absolute bottom-[2em] left-[1.55em] top-[2em] w-[0.2em] rounded-full bg-[#bfe9d8]" />
            {t.stops.map(([time, name, note], i) => (
              <div key={time} className={`g${i + 4} relative flex items-center gap-[0.8em]`}>
                <span className="grid size-[3.2em] shrink-0 place-items-center rounded-full bg-mint text-[0.98em] font-semibold text-green-text"><span className="text-[0.85em]">{time}</span></span>
                <span className="min-w-0 flex-1 rounded-[1.1em] bg-white px-[0.9em] py-[0.7em]">
                  <strong className="block font-semibold leading-tight">{name}</strong>
                  <span className="block text-[0.85em] leading-snug text-soft">{note}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="g8 mt-[0.9em] rounded-[1.1em] bg-[#fdf0d3] px-[0.9em] py-[0.7em] text-[0.92em]">{t.tip}</p>
          <p className="g8 mt-[0.7em] rounded-full bg-ink py-[0.7em] text-center font-semibold text-white">{t.save}</p>
        </div>
      </div>
    </div>
  );
}

const clips = ["/photos/playa-buye-1.webp", "/photos/bosque-estatal-de-toro-negro-1.webp", "/photos/cueva-del-indio-2.webp"];

export function ReelsScreen({ lang }: { lang: Lang }) {
  const t = copy[lang].demos.reels;
  return (
    <div className="screen">
      <div className="s-feed text-white [&>div]:h-full">
        {[0, 1, 2, 0].map((n, i) => (
          <div key={i} className="relative h-full overflow-clip border-y-3 border-ink bg-ink">
            <Image src={clips[n]} alt="" fill sizes="600px" loading="eager" className="s-zoom object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.5),transparent_20%,transparent_45%,rgba(0,0,0,0.82))]" />
            <span className="absolute left-[1.1em] top-[3.1em] rounded-full bg-white px-[0.9em] py-[0.35em] text-[0.88em] font-semibold text-ink">{t.sample}</span>
            <div className="absolute bottom-[8.4em] right-[0.9em] grid gap-[1em]">
              <span className="s-heart grid size-[2.7em] place-items-center rounded-full bg-black/45">
                <svg viewBox="0 0 24 24" className="size-[1.5em]" fill="#ff6b6b"><path d="M12 21S3 15.2 3 8.9A4.9 4.9 0 0 1 12 6a4.9 4.9 0 0 1 9 2.9C21 15.2 12 21 12 21z" /></svg>
              </span>
              <span className="grid size-[2.7em] place-items-center rounded-full bg-black/45">
                <svg viewBox="0 0 24 24" className="size-[1.4em]" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round"><path d="M6 3h12v18l-6-4.5L6 21z" /></svg>
              </span>
            </div>
            <div className="absolute inset-x-[1.1em] bottom-[1.5em]">
              <p className="flex items-center gap-[0.5em] font-semibold">
                <span className="grid size-[2.2em] place-items-center rounded-full bg-mint"><svg viewBox="0 0 48 48" className="size-[1.4em]"><path d={PIN} fill="#1d9e75" /></svg></span>
                {t.verified}
                <svg viewBox="0 0 20 20" className="size-[1.2em]"><circle cx="10" cy="10" r="9" fill="#1d9e75" /><path d="M6 10.3l2.7 2.7L14 7.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </p>
              <p className="mt-[0.5em] text-[1.35em] font-bold leading-tight tracking-tight">{t.spots[n]}</p>
              <p className="mt-[0.4em] flex items-center gap-[0.6em] text-[0.92em]">
                {t.rating}
                <span className="flex gap-[0.1em]">
                  {[0, 1, 2, 3, 4].map((s) => <svg key={s} viewBox="0 0 20 20" className="size-[1.1em]" fill="#f2b544"><path d="M10 1.8l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8L6 11.8l-4.3-4 5.8-.7z" /></svg>)}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
