"use client";

import Image from "next/image";
import { useState } from "react";
import { copy, type Lang } from "@/lib/copy";
import { OFFER, PLAN_IDS, type PlanId } from "@/lib/offer";
import WaitlistForm from "./WaitlistForm";

/** Business plans side by side, a preview of each one, and the signup form. */
export default function Plans({ lang }: { lang: Lang }) {
  const t = copy[lang].business;
  const [plan, setPlan] = useState<PlanId>("local");
  const [name, setName] = useState("");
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
                  <span className="font-display text-[3rem] font-extrabold leading-none tracking-tight">{OFFER.businessPlans[id]}</span>
                  <span className="opacity-85">{t.perMonth}</span>
                </span>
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

      <div className="mt-16 grid items-center gap-12 md:grid-cols-2">
        <figure className="mx-auto w-[280px] md:w-[300px]">
          {PLAN_IDS.map((id) => (
            <div key={id} hidden={plan !== id} data-plan={id} className="swap" role="img" aria-label={`${t.preview.title}: ${t.plans[id].name}. ${t.plans[id].shows}`}>
              <Preview lang={lang} plan={id} name={shown} />
            </div>
          ))}
          <figcaption className="mt-4 text-center text-[0.9375rem] text-soft">{t.preview.note}</figcaption>
        </figure>
        <div>
          <h3 className="text-[1.75rem] md:text-[2.5rem]">{t.preview.title}</h3>
          {PLAN_IDS.map((id) => (
            <div key={id} hidden={plan !== id} data-plan={id}>
              <p className="mt-4 max-w-[46ch] text-[1.125rem] text-soft">{t.plans[id].shows}</p>
              <p className="mt-6 max-w-[46ch] text-[1.125rem] font-semibold">{t.chosen(t.plans[id].name, OFFER.businessPlans[id])}</p>
            </div>
          ))}
          <p className="mb-6 mt-2 text-soft">{t.preview.hint}</p>
          <WaitlistForm lang={lang} only="business" submitLabel={t.submit} plan={plan} onBusinessName={setName} />
          <p className="mt-3 max-w-md text-[0.875rem] text-soft">{t.switchNote}</p>
        </div>
      </div>
    </>
  );
}

const bar = "block rounded-full bg-[#e5dfd3]";

function Row({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-2">
      {children ?? (
        <>
          <span className="size-16 shrink-0 rounded-xl bg-[#efeae1]" />
          <span className="grid flex-1 gap-2"><span className={`${bar} h-2.5 w-3/4`} /><span className={`${bar} h-2 w-1/2`} /></span>
        </>
      )}
    </div>
  );
}

/** A small copy of the app screen each plan gives you. Sample photos, any name. */
function Preview({ lang, plan, name }: { lang: Lang; plan: PlanId; name: string }) {
  const t = copy[lang].business.preview;
  const biz = <strong data-biz className="block truncate font-semibold leading-tight">{name}</strong>;
  const where = <span className="block text-[0.75rem] text-soft">{t.category} · {t.town}</span>;
  const photo = (n: number, cls: string) => (
    <Image src={`/app/spot-${n}.webp`} alt="" width={640} height={960} sizes="300px" loading="eager" className={`object-cover ${cls}`} />
  );

  return (
    <div aria-hidden="true" className="rounded-[44px] bg-ink p-2.5">
      <div className="relative aspect-[540/1100] overflow-hidden rounded-[34px] bg-[#f7f4ef] text-[0.875rem] leading-snug text-ink">
        {plan === "semilla" && (
          <div className="grid gap-3 p-4 pt-6">
            <p className="text-[1.5rem] font-bold tracking-tight">{t.list}</p>
            <Row />
            <div className="rounded-2xl ring-3 ring-green">
              <Row>{photo(1, "size-16 shrink-0 rounded-xl")}<span className="min-w-0">{biz}{where}</span></Row>
            </div>
            <Row /><Row /><Row />
          </div>
        )}

        {plan === "local" && (
          <div>
            {photo(1, "h-[165px] w-full rounded-b-2xl")}
            <div className="mt-1.5 grid grid-cols-2 gap-1.5">{photo(2, "h-[84px] w-full rounded-xl")}{photo(3, "h-[84px] w-full rounded-xl")}</div>
            <div className="p-4">
              <strong data-biz className="block truncate text-[1.375rem] font-bold leading-tight tracking-tight">{name}</strong>
              {where}
              <p className="mt-1.5">{t.tagline}</p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-center text-[0.8125rem] font-semibold">
                <span className="rounded-full bg-white py-2">{t.call}</span>
                <span className="rounded-full bg-white py-2">{t.web}</span>
                <span className="col-span-2 rounded-full bg-button py-2.5 text-white">{t.go}</span>
              </div>
              <p className="mt-4 font-semibold">{t.hours}</p>
              {t.days.map((d, i) => (
                <p key={d} className="mt-1 flex justify-between text-[0.8125rem] text-soft"><span>{d}</span><span>{i ? "11:00 - 23:00" : "11:00 - 21:00"}</span></p>
              ))}
            </div>
          </div>
        )}

        {plan === "vecino" && (
          <div className="p-4 pt-6">
            <p className="text-[1.375rem] font-bold leading-[1.1] tracking-tight">{t.home}</p>
            <div className="relative mt-4 overflow-hidden rounded-2xl bg-white ring-3 ring-green">
              {photo(1, "h-[190px] w-full")}
              <span className="absolute left-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 text-[0.75rem] font-semibold">{t.sponsored}</span>
              <span className="block p-3">
                <strong data-biz className="block truncate text-[1.125rem] font-bold leading-tight">{name}</strong>
                {where}
              </span>
            </div>
            <p className="mb-2 mt-4 font-semibold">{t.picks}</p>
            <div className="grid gap-2">
              <Row>{photo(2, "size-16 shrink-0 rounded-xl")}<span className="min-w-0">{biz}{where}<span className="text-[0.75rem] font-semibold text-green-text">{t.sponsored}</span></span></Row>
              <Row /><Row />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
