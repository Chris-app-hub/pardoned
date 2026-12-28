"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { copy, type Lang } from "@/lib/copy";
import { places } from "@/lib/places";
import { startStrip } from "@/lib/strip";
import { PIN } from "./Logo";

const colors = ["bg-button text-white", "bg-ink text-white", "bg-mint text-green-text", "bg-ink text-white", "bg-button text-white"];

function Cards({ lang, hidden = false }: { lang: Lang; hidden?: boolean }) {
  let n = 0;
  return (
    <ul className="flex shrink-0 gap-4 pr-4" aria-hidden={hidden || undefined}>
      {places.map((p) => {
        const about = `${p.kind[lang]}, ${p.town[lang]}`;
        return (
          <li
            key={p.name}
            className={`relative h-56 w-72 shrink-0 overflow-hidden rounded-3xl bg-cover bg-center md:h-72 md:w-96 ${p.photo ? "text-white" : colors[n++ % colors.length]}`}
            style={p.blur ? { backgroundImage: `url(${p.blur})` } : undefined}
          >
            {p.photo ? (
              <>
                <Image src={p.photo} alt="" fill sizes="(min-width: 768px) 384px, 288px" loading="eager" fetchPriority="low" draggable={false} className="object-cover" />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(0,0,0,0.78))]" />
              </>
            ) : (
              <svg viewBox="0 0 48 48" aria-hidden="true" className="absolute -right-8 -top-8 size-44 opacity-15 md:size-56"><path d={PIN} fill="currentColor" /></svg>
            )}
            <span className="absolute inset-x-6 bottom-5">
              <span className="block font-display text-[1.5rem] font-bold leading-[1.05] tracking-tight md:text-[1.875rem]">{p.name}</span>
              <span className="mt-1.5 block text-[1rem]">{about}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Restaurants and tours, drifting slowly. It can be dragged or swiped. */
export default function PhotoStrip({ lang }: { lang: Lang }) {
  const label = copy[lang].places.label;
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? startStrip(ref.current) : undefined), []);

  return (
    <>
      <p className="mx-auto mb-6 max-w-6xl px-5 font-semibold text-green-text md:px-8">{label}</p>
      <div ref={ref} data-strip className="strip-wrap" tabIndex={0} role="group" aria-label={label}>
        <div data-track className="strip flex w-max">
          <Cards lang={lang} />
          <Cards lang={lang} hidden />
        </div>
      </div>
    </>
  );
}
