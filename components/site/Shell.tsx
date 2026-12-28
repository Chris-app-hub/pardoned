import type { Metadata } from "next";
import localFont from "next/font/local";
import { copy, href, type Lang } from "@/lib/copy";
import { OPEN_AT_TOP } from "@/lib/place";
import Place from "./Place";
import Visit from "./Visit";

// Font files live in the repo, so the build and the visitors never call Google.
const bricolage = localFont({
  src: "../../lib/fonts/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
});
const dmSans = localFont({
  src: "../../lib/fonts/dm-sans-latin-wght-normal.woff2",
  variable: "--font-dm-sans",
  weight: "100 1000",
});

/** The page frame for one language. Each language has its own root layout so <html lang> is right. */
export default function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${bricolage.variable} ${dmSans.variable} antialiased`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: OPEN_AT_TOP }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-button focus:px-5 focus:py-3 focus:text-white"
        >
          {copy[lang].nav.skip}
        </a>
        {children}
        <Place />
        <Visit />
      </body>
    </html>
  );
}

export function pageMeta(lang: Lang, path = "", title?: string): Metadata {
  const m = copy[lang].meta;
  const t = title ? `${title} | PaDonde` : m.title;
  return {
    metadataBase: new URL("https://padonde.co"),
    title: t,
    description: m.description,
    alternates: {
      canonical: href(lang, path),
      languages: { en: href("en", path), es: href("es", path) },
    },
    openGraph: {
      title: t,
      description: m.description,
      siteName: "PaDonde",
      type: "website",
      url: href(lang, path),
      locale: lang === "es" ? "es_PR" : "en_US",
      images: [{ url: `/og-${lang}.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
