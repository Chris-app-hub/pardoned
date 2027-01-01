"use client";

import { useId, useRef, useState } from "react";
import { copy, href, type Lang } from "@/lib/copy";
import { PIN } from "./Logo";
import { CONTACT_EMAIL, type PlanId } from "@/lib/offer";
import { visitSource } from "@/lib/source";

type Who = "traveler" | "business";
type Status = "idle" | "loading" | "done" | "confirm" | "invalid_email" | "invalid_name" | "too_many" | "server";

/** Pins that jump out of the card when someone joins. */
function Burst() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3">
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const far = i % 2 ? 190 : 130;
        return (
          <svg
            key={i}
            width="24"
            height="24"
            viewBox="0 0 48 48"
            className="burst absolute"
            style={{ "--tx": `${Math.round(Math.cos(a) * far)}px`, "--ty": `${Math.round(Math.sin(a) * far)}px`, "--tr": `${i * 40 - 200}deg` } as React.CSSProperties}
          >
            <path d={PIN} fill={i % 3 === 0 ? "#f2b544" : "#1d9e75"} />
          </svg>
        );
      })}
    </span>
  );
}

interface Props {
  lang: Lang;
  /** Set it to lock the form to one kind of person and hide the switch. */
  only?: Who;
  submitLabel?: string;
  /** Business plan picked on the page. */
  plan?: PlanId;
  onBusinessName?: (name: string) => void;
}

const field =
  "h-13 w-full rounded-[14px] border-2 border-[#8f8b80] bg-white px-4 text-ink placeholder:text-[#6e6e67] focus:border-green focus:outline-none aria-invalid:border-error";

export default function WaitlistForm({ lang, only, submitLabel, plan, onBusinessName }: Props) {
  const t = copy[lang].form;
  const id = useId();
  const [who, setWho] = useState<Who>(only ?? "traveler");
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const businessName = String(data.get("businessName") ?? "").trim();

    if (who === "business" && !businessName) {
      setStatus("invalid_name");
      nameRef.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatus("invalid_email");
      emailRef.current?.focus();
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, type: who, businessName, plan, lang, source: visitSource(), website: data.get("website") }),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok) setStatus(out.confirm ? "confirm" : "done");
      else setStatus(["invalid_email", "invalid_name", "too_many"].includes(out.error) ? out.error : "server");
    } catch {
      setStatus("server");
    }
  }

  async function share() {
    const url = `https://padonde.co${lang === "es" ? "/es" : ""}?utm_source=friend`;
    try {
      if (navigator.share) await navigator.share({ title: "PaDonde", text: t.shareText, url });
      else {
        await navigator.clipboard.writeText(`${t.shareText} ${url}`);
        setCopied(true);
      }
    } catch {
      // They closed the share sheet.
    }
  }

  if (status === "done" || status === "confirm") {
    return (
      <div role="status" data-joined={who} className="rise relative w-full max-w-md rounded-3xl bg-mint p-6 text-ink">
        <Burst />
        <p className="font-display text-2xl font-bold tracking-tight">{t.okTitle}</p>
        <p className="mt-2">
          {status === "confirm" ? t.confirm : who === "business" ? t.okBusiness : t.okTraveler}
        </p>
        <button
          type="button"
          onClick={share}
          className="mt-5 min-h-11 cursor-pointer rounded-full bg-ink px-6 font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          {copied ? t.copied : t.share}
        </button>
      </div>
    );
  }

  const error =
    status === "invalid_email" ? t.errEmail : status === "invalid_name" ? t.errName : status === "too_many" ? t.errMany : status === "server" ? t.errServer : null;

  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-md text-left text-ink">
      {!only && (
        <fieldset className="mb-3">
          <legend className="sr-only">{t.legend}</legend>
          <div className="inline-flex rounded-full bg-sand-2 p-1">
            {(["traveler", "business"] as const).map((w) => (
              <label
                key={w}
                className="relative cursor-pointer rounded-full px-5 py-2 text-[0.9375rem] font-semibold transition-colors has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-green"
              >
                <input
                  type="radio"
                  name="who"
                  value={w}
                  checked={who === w}
                  onChange={() => { setWho(w); setStatus("idle"); }}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
                {t[w]}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex flex-col gap-3">
        {who === "business" && (
          <div>
            <label htmlFor={`${id}-name`} className="mb-1 block text-[0.9375rem] font-semibold">{t.businessName}</label>
            <input
              ref={nameRef}
              id={`${id}-name`}
              name="businessName"
              autoComplete="organization"
              maxLength={120}
              onChange={(e) => onBusinessName?.(e.target.value)}
              placeholder={t.businessPlaceholder}
              aria-invalid={status === "invalid_name"}
              aria-describedby={status === "invalid_name" ? `${id}-err` : undefined}
              className={field}
            />
          </div>
        )}
        <div>
          <label htmlFor={`${id}-email`} className="mb-1 block text-[0.9375rem] font-semibold">{t.email}</label>
          <input
            ref={emailRef}
            id={`${id}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            aria-invalid={status === "invalid_email"}
            aria-describedby={status === "invalid_email" ? `${id}-err` : undefined}
            className={field}
          />
        </div>
        {who === "business" && !only && (
          <a href="#business" className="inline-flex min-h-11 items-center self-start font-semibold underline underline-offset-4">
            {copy[lang].offer.seePlans}
          </a>
        )}
        {/* Trap for bots. Hidden from people and screen readers. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-13 cursor-pointer rounded-full bg-button px-7 font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "loading" ? t.sending : submitLabel ?? t.submit}
        </button>
      </div>

      <p id={`${id}-err`} role="alert" className="mt-3 font-semibold text-error empty:hidden">
        {error}
        {(status === "server" || status === "too_many") && (
          <>{" "}<a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>
        )}
      </p>
      <p className="mt-3 text-[0.875rem] text-soft">
        {t.note}{" "}
        <a href={href(lang, "/privacy")} className="underline underline-offset-2">{t.privacy}</a>
      </p>
    </form>
  );
}
