"use client";

import { useRef, useState } from "react";
import { copy, type Lang } from "@/lib/copy";
import { OFFER, PLAN_IDS, type PlanId } from "@/lib/offer";
import PlanDemo from "./PlanDemo";
import Scene from "./Scene";
import WaitlistForm from "./WaitlistForm";

/** Business plans side by side, a preview of each one, and the signup form. */
export default function Plans({ lang }: { lang: Lang }) {
  const t = copy[lang].business;
  const demos = copy[lang].demos;
  const [plan, setPlan] = useState<PlanId>("local");
  const [name, setName] = useState("");
  const preview = useRef<HTMLElement>(null);
  // On a phone the preview is far below the cards, so bring people to it.
  const show = () => {
    if (window.matchMedia("(max-width: 767px)").matches) preview.current?.scrollIntoView();
  };
  const shown = name.trim() || t.preview.sample;

  return (
    <>
      <fieldset className="mt-10">
        <legend className="sr-only">{t.legend}</legend>
        <div className="grid gap-4 md:grid-cols-3">
          {PLAN_IDS.map((id) => {
            const p = t.plans[id];
            return (
              <label
                key={id}
                className="group relative flex cursor-pointer flex-col rounded-3xl bg-sand p-6 transition-[background-color,color,transform] duration-300 hover:-translate-y-1 has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-green"
              >
                <input
                  type="radio"
                  name="plan"
                  value={id}
                  checked={plan === id}
                  onChange={() => setPlan(id)}
                  onClick={show}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-[1.75rem] font-bold leading-tight tracking-tight">{p.name}</span>
                  {id === "local" && (
                    <span className="rounded-full bg-mint px-3 py-1 text-[0.875rem] font-semibold text-green-text">{t.pick}</span>
                  )}
                </span>
                <span className="opacity-85">{p.line}</span>
                <span className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-[3rem] font-extrabold leading-none tracking-tight">{OFFER.businessPlans[id] ?? t.free}</span>
                  {OFFER.businessPlans[id] && <span className="opacity-85">{t.perMonth}</span>}
                </span>
                {OFFER.businessPlans[id] && (
                  <span className="mt-4 flex items-start gap-2.5 rounded-2xl bg-mint px-3.5 py-2.5 text-[0.9375rem] font-semibold leading-snug text-green-text">
                    <svg width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0" aria-hidden="true">
                      <rect x="2.5" y="7" width="11" height="7.5" rx="2" fill="currentColor" />
                      <path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    {t.lock}
                  </span>
                )}
                <span className="mt-5 grid gap-2 text-[1rem] leading-snug">
                  {p.features.map((f) => (
                    <span key={f} className="flex gap-2.5">
                      <svg width="18" height="18" viewBox="0 0 22 22" className="mt-0.5 shrink-0" aria-hidden="true">
                        <path d="M4 11.5l4.5 4.5L18 6.5" fill="none" stroke="var(--pd-green)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </span>
                  ))}
                </span>
                <span aria-hidden="true" className="mt-auto pt-6">
                  <span className="block rounded-full border-2 border-current py-2.5 text-center font-semibold group-has-checked:hidden">{t.choose}</span>
                  <span className="hidden rounded-full border-2 border-green bg-button py-2.5 text-center font-semibold text-white group-has-checked:block">{t.selected}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-10 grid gap-x-12 gap-y-8 md:mt-16 md:grid-cols-2 md:grid-rows-[auto_1fr]">
        <div className="md:col-start-2 md:self-end">
          <h3 className="text-[1.75rem] md:text-[2.5rem]">{t.preview.title}</h3>
          {PLAN_IDS.map((id) => (
            <div key={id} hidden={plan !== id} data-plan={id}>
              <p className="mt-4 max-w-[46ch] text-[1.125rem] font-semibold">{t.chosen(t.plans[id].name, OFFER.businessPlans[id])}</p>
              <p className="mt-3 max-w-[46ch] text-[1.125rem] text-soft">{t.plans[id].shows}</p>
            </div>
          ))}
        </div>
        <figure ref={preview} className="mx-auto scroll-mt-4 w-[min(250px,calc((100svh-116px)/2.17))] md:col-start-1 md:row-span-2 md:row-start-1 md:w-[300px] md:self-center">
          {PLAN_IDS.map((id) => (
            <div key={id} hidden={plan !== id} data-plan={id} className="swap">
              <Scene alt={`${t.preview.title}: ${t.plans[id].name}. ${t.plans[id].shows}`} play={demos.play} pause={demos.pause}>
                <PlanDemo lang={lang} plan={id} name={shown} />
              </Scene>
            </div>
          ))}
          <figcaption className="mt-4 text-center text-[0.9375rem] text-soft">{t.preview.note}</figcaption>
        </figure>
        <div className="md:col-start-2">
          <p className="mb-6 text-soft">{t.preview.hint}</p>
          <WaitlistForm lang={lang} only="business" submitLabel={t.submit} plan={plan} onBusinessName={setName} />
          <p className="mt-3 max-w-md text-[0.875rem] text-soft">{t.switchNote}</p>
        </div>
      </div>
    </>
  );
}
