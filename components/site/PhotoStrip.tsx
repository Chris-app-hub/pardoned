"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { copy, type Lang } from "@/lib/copy";
import { places } from "@/lib/places";
import { startStrip } from "@/lib/strip";

function Photos({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 gap-4 pr-4" aria-hidden={hidden || undefined}>
      {places.map((p) => (
        <li
          key={p.src}
          className="relative h-56 w-72 shrink-0 overflow-hidden rounded-3xl bg-cover bg-center md:h-72 md:w-96"
          style={{ backgroundImage: `url(${p.blur})` }}
        >
          <Image
            src={p.src}
            alt={hidden ? "" : `${p.name}, ${p.town}`}
            fill
            sizes="(min-width: 768px) 384px, 288px"
            loading="eager"
            fetchPriority="low"
            draggable={false}
            className="object-cover"
          />
          <span aria-hidden="true" className="absolute bottom-3 left-3 rounded-full bg-sand px-3 py-1 text-[0.875rem] font-semibold">
            {p.name} <span className="font-normal text-soft">{p.town}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Real places, always moving. Drag it, swipe it, or use the buttons. */
export default function PhotoStrip({ lang }: { lang: Lang }) {
  const t = copy[lang].places;
  const ref = useRef<HTMLDivElement>(null);
  const strip = useRef<ReturnType<typeof startStrip> | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    const s = startStrip(ref.current);
    strip.current = s;
    return () => s.stop();
  }, []);

  const button =
    "grid size-12 cursor-pointer place-items-center rounded-full border-2 border-line bg-white text-ink transition-transform hover:scale-105 active:scale-95";
  const icon = (d: string) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );

  return (
    <>
      <div className="mx-auto mb-6 flex max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <p>
          <span className="block font-semibold text-green-text">{t.label}</span>
          <span className="block text-[0.9375rem] text-soft">{t.hint}</span>
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" data-prev aria-label={t.prev} onClick={() => strip.current?.nudge(-1)} className={button}>{icon("M12 4l-6 6 6 6")}</button>
          <button type="button" data-pause aria-label={paused ? t.play : t.pause} onClick={() => setPaused(!paused)} className={button}>
            {icon(paused ? "M7 4.5v11l8-5.5z" : "M7 5v10M13 5v10")}
          </button>
          <button type="button" data-next aria-label={t.next} onClick={() => strip.current?.nudge(1)} className={button}>{icon("M8 4l6 6-6 6")}</button>
        </div>
      </div>
      <div ref={ref} data-strip data-paused={paused} className="strip-wrap" tabIndex={0} role="group" aria-label={t.label}>
        <div data-track className="strip flex w-max">
          <Photos />
          <Photos hidden />
        </div>
      </div>
    </>
  );
}
