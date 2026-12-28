import Image from "next/image";
import { copy, type Lang } from "@/lib/copy";
import type { PlanId } from "@/lib/offer";

/**
 * The same short story for every plan: a traveler finds the business, taps it,
 * and sees its page. Only what the plan includes changes. Sample business,
 * photos, menu and prices. The animation is in globals.css (.plan-*).
 */

const bar = "block rounded-full bg-[#e5dfd3]";
const tile = "rounded-[1.1em] bg-white";

function Ghost() {
  return (
    <div className={`${tile} flex items-center gap-[0.8em] p-[0.6em]`}>
      <span className="size-[4.4em] shrink-0 rounded-[0.8em] bg-[#efeae1]" />
      <span className="grid flex-1 gap-[0.6em]"><span className={`${bar} h-[0.7em] w-3/4`} /><span className={`${bar} h-[0.55em] w-1/2`} /></span>
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <span className="grid size-[2.2em] shrink-0 place-items-center rounded-full bg-mint text-green-text">
      <svg viewBox="0 0 24 24" className="size-[1.2em]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
    </span>
  );
}
const CLOCK = "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z";
const PLACE = "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z";
const PHONE = "M6 3h3l1.5 4.5L8.5 9a12 12 0 0 0 6.5 6.5l1.5-2L21 15v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z";

export default function PlanDemo({ lang, plan, name }: { lang: Lang; plan: PlanId; name: string }) {
  const t = copy[lang].business.preview;
  const full = plan !== "semilla";
  const photo = (n: number, cls: string) => (
    <Image src={`/app/spot-${n}.webp`} alt="" width={640} height={960} sizes="300px" loading="eager" className={`object-cover ${cls}`} />
  );
  const where = <span className="block text-[0.86em] text-soft">{t.category} · {t.town}</span>;
  const sponsored = <span className="text-[0.86em] font-semibold text-green-text">{t.sponsored}</span>;
  const tap = <span className="plan-tap" />;

  const info = (
    <div className={`${tile} mt-[0.9em] grid gap-[0.8em] p-[0.9em]`}>
      {[[CLOCK, t.hours, t.hoursValue], [PLACE, t.address, t.addressValue], [PHONE, t.phone, "787-555-0134"]].map(([d, label, value]) => (
        <div key={label} className="flex items-center gap-[0.8em]">
          <Icon d={d} />
          <span><strong className="block font-semibold leading-tight">{label}</strong><span className="block text-[0.9em] text-soft">{value}</span></span>
        </div>
      ))}
    </div>
  );

  const map = (
    <div className="relative mt-[0.9em] h-[8em] overflow-clip rounded-[1.1em] bg-[#e3ecdf]">
      <svg viewBox="0 0 260 120" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none" stroke="#fff" strokeWidth="9"><path d="M-10 84C60 70 90 96 150 78s80-30 130-22M70-10c8 50-6 90 10 150M176-10c-10 40 10 80 0 150" /></svg>
      <svg viewBox="0 0 24 24" className="absolute left-1/2 top-1/2 size-[2.8em] -translate-x-1/2 -translate-y-full" fill="#15805d"><path d="M12 22s8-7 8-13A8 8 0 0 0 4 9c0 6 8 13 8 13z" /><circle cx="12" cy="9" r="3" fill="#fff" /></svg>
    </div>
  );

  return (
    <div className="plan-demo" aria-hidden="true">
      {/* Where travelers find the business */}
      <div className="plan-find p-[1.1em] pt-[3.6em]">
        {plan === "vecino" ? (
          <>
            <p className="text-[1.5em] font-bold leading-[1.1] tracking-tight">{t.home}</p>
            <div className={`${tile} relative mt-[1em] overflow-clip`}>
              {photo(1, "h-[12.5em] w-full")}
              <span className="absolute left-[0.7em] top-[0.7em] rounded-full bg-white px-[0.8em] py-[0.25em]">{sponsored}</span>
              <span className="block p-[0.9em]"><strong data-biz className="block truncate text-[1.2em] font-bold leading-tight">{name}</strong>{where}</span>
              {tap}
            </div>
            <p className="mb-[0.6em] mt-[1em] text-[1.05em] font-semibold">{t.picks}</p>
            <div className="grid gap-[0.6em]">
              <div className={`${tile} flex items-center gap-[0.8em] p-[0.6em]`}>
                {photo(2, "size-[4.4em] shrink-0 rounded-[0.8em]")}
                <span className="min-w-0"><strong data-biz className="block truncate font-semibold leading-tight">{name}</strong>{where}{sponsored}</span>
              </div>
              <Ghost /><Ghost />
            </div>
          </>
        ) : (
          <>
            <p className="text-[1.6em] font-bold leading-tight tracking-tight">{t.list}</p>
            <p className="mb-[0.8em] mt-[0.7em] rounded-full bg-white px-[1.2em] py-[0.7em] text-soft">{t.search}</p>
            <div className="grid gap-[0.6em]">
              <Ghost />
              <div className={`${tile} relative flex items-center gap-[0.8em] p-[0.6em]`}>
                {photo(1, "size-[4.4em] shrink-0 rounded-[0.8em]")}
                <span className="min-w-0"><strong data-biz className="block truncate font-semibold leading-tight">{name}</strong>{where}</span>
                {tap}
              </div>
              <Ghost /><Ghost /><Ghost /><Ghost />
            </div>
          </>
        )}
      </div>

      {/* The page they open */}
      <div className="plan-page">
        <span className="absolute inset-x-0 top-0 z-10 h-[3em] bg-sand" />
        <div className={`pt-[3em] ${full ? "plan-scroll" : ""}`}>
          <div className="relative">
            {photo(1, `w-full ${full ? "h-[13em]" : "h-[14em]"}`)}
          </div>
          {full && <div className="mt-[0.4em] grid grid-cols-3 gap-[0.4em]">{photo(2, "h-[5.5em] w-full")}{photo(3, "h-[5.5em] w-full")}{photo(1, "h-[5.5em] w-full object-bottom")}</div>}
          <div className="p-[1.1em]">
            <strong data-biz className="block truncate text-[1.6em] font-bold leading-tight tracking-tight">{name}</strong>
            {where}
            <span className="mt-[0.6em] inline-flex items-center gap-[0.4em] rounded-full bg-mint px-[0.8em] py-[0.3em] text-[0.9em] font-semibold text-green-text">
              <svg viewBox="0 0 20 20" className="size-[1.1em]"><circle cx="10" cy="10" r="9" fill="#1d9e75" /><path d="M6 10.3l2.7 2.7L14 7.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {t.verified}
            </span>
            <p className="mt-[0.7em]">{full ? t.story : t.tagline}</p>
            {full && (
              <div className="mt-[0.9em] grid grid-cols-2 gap-[0.5em] text-center font-semibold">
                <span className="rounded-full bg-white py-[0.7em]">{t.call}</span>
                <span className="rounded-full bg-white py-[0.7em]">{t.web}</span>
                <span className="col-span-2 rounded-full bg-button py-[0.8em] text-white">{t.go}</span>
              </div>
            )}
            {full && (
              <div className="mt-[0.9em] rounded-[1.1em] bg-[#fdf0d3] p-[0.9em]">
                <span className="block text-[0.86em] text-[#6b4a00]">{t.dealTag}</span>
                <strong className="block text-[1.1em] font-semibold leading-tight">{t.deal}</strong>
              </div>
            )}
            {full && (
              <div className={`${tile} mt-[0.9em] p-[0.9em]`}>
                <strong className="font-semibold">{t.menu}</strong>
                {t.dishes.map(([dish, price]) => (
                  <p key={dish} className="mt-[0.5em] flex justify-between gap-[1em] border-t border-line pt-[0.5em]"><span>{dish}</span><span className="text-soft">{price}</span></p>
                ))}
              </div>
            )}
            {info}
            {map}
          </div>
        </div>
      </div>
    </div>
  );
}
