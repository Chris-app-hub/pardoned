import Image from "next/image";
import { copy, type Lang } from "@/lib/copy";
import Device from "./Device";
import Phone from "./Phone";
import { AskScreen, ReelsScreen } from "./Screens";

/** Photos and small app pieces around the phone. x and y are from the middle, z is depth. */
const photos = [
  { src: "castillo-san-felipe-del-morro-2", x: "max(-38vw, -560px)", y: "13svh", r: "-8deg", z: 26, cls: "w-28 md:w-52" },
  { src: "playa-buye-1", x: "min(38vw, 560px)", y: "9svh", r: "7deg", z: 22, cls: "w-28 md:w-52" },
  { src: "bosque-estatal-de-toro-negro-1", x: "max(-25vw, -350px)", y: "34svh", r: "5deg", z: 40, cls: "hidden w-40 md:block" },
  { src: "cueva-del-indio-2", x: "min(26vw, 360px)", y: "35svh", r: "-6deg", z: 36, cls: "hidden w-44 md:block" },
];

function Side({ label, side, children }: { label: string; side: -1 | 1; children: React.ReactNode }) {
  return (
    <div className="open-phone side" aria-hidden="true" style={{ "--s": side } as React.CSSProperties}>
      <Device over={side === 1}>{children}</Device>
      <p className="absolute -top-14 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[1rem] font-semibold shadow-md md:block">{label}</p>
    </div>
  );
}

/** First screen: the phone stands up as you scroll, then two more fan out behind it. */
export default function Opening({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const d = t.demos;
  const float = (key: string, i: number, x: string, y: string, r: string, z: number, cls: string, child: React.ReactNode) => (
    <div key={key} className={`float ${cls}`} style={{ "--i": i, "--x": x, "--y": y, "--r": r, "--z": z } as React.CSSProperties}>
      <div><div>{child}</div></div>
    </div>
  );
  const chip = "flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[1rem] font-semibold shadow-[0_12px_30px_-10px_rgba(26,26,24,0.35)]";

  return (
    <section className="open" data-open>
      <div className="stage" data-stage>
        <p className="open-back px-5 font-display text-[2rem] font-extrabold leading-none tracking-tight md:text-[3.5rem]">{t.hero.trio}</p>
        <div className="open-head px-5">
          <h1 lang="es" className="text-[clamp(2.9rem,10.5vw,8rem)] font-extrabold leading-[0.95]">
            {t.hero.title.split(" ").map((w, i) => (
              <span key={w}>
                {i > 0 && " "}
                <span className="word" style={{ "--i": i } as React.CSSProperties}><span>{w}</span></span>
              </span>
            ))}
          </h1>
          <p className="rise mt-3 font-display text-[1.5rem] font-semibold leading-tight tracking-tight text-green-text md:text-[2rem]" style={{ animationDelay: "0.4s" }}>{t.hero.tagline}</p>
          <p className="rise mt-2 text-balance text-[1.0625rem] text-soft md:text-[1.1875rem]" style={{ animationDelay: "0.5s" }}>{t.hero.line}</p>
          <a
            href="#join"
            className="rise mt-5 inline-flex min-h-12 items-center rounded-full bg-button px-7 font-semibold text-white transition-transform hover:scale-[1.04] active:scale-[0.98]"
            style={{ animationDelay: "0.6s" }}
          >
            {t.nav.join}
          </a>
        </div>

        {photos.map((p, i) =>
          float(p.src, i, p.x, p.y, p.r, p.z, p.cls,
            <Image src={`/photos/${p.src}.webp`} alt="" width={416} height={312} sizes="208px" loading="eager" className="aspect-[4/3] w-full rounded-2xl border-4 border-white object-cover shadow-[0_18px_40px_-16px_rgba(26,26,24,0.5)]" />
          )
        )}
        {float("trip", 4, "max(-17vw, -235px)", "12svh", "-4deg", 50, "hidden md:block",
          <span className={chip}><span className="size-2.5 rounded-full bg-green" />{t.hero.chips[0]}</span>
        )}
        {float("saved", 5, "min(17vw, 230px)", "20svh", "5deg", 54, "hidden md:block",
          <span className={chip}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#e64c4c" aria-hidden="true"><path d="M12 21S3 15.2 3 8.9A4.9 4.9 0 0 1 12 6a4.9 4.9 0 0 1 9 2.9C21 15.2 12 21 12 21z" /></svg>
            {t.hero.chips[1]}
          </span>
        )}

        <Side label={`${d.items[0].label} (${d.soon})`} side={-1}><AskScreen lang={lang} /></Side>
        <Side label={`${d.items[2].label} (${d.soon})`} side={1}><ReelsScreen lang={lang} /></Side>
        <div className="open-phone mid">
          <div className="enter">
            <Phone video={`trip-${lang}`} alt={t.hero.phoneAlt} play={t.hero.phonePlay} pause={t.hero.phonePause} />
          </div>
        </div>
      </div>
    </section>
  );
}
