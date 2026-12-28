/**
 * Where a visitor came from, saved as a Mailchimp tag when they join
 * ("from-instagram"). Links use ?utm_source=instagram, tiktok, qr and so on.
 * Without that, the site that sent them is used. Only names on this list are
 * kept, so nobody can fill Mailchimp with made-up tags.
 */
export const SOURCES = ["instagram", "tiktok", "facebook", "reddit", "youtube", "whatsapp", "google", "email", "qr", "friend", "other", "direct"] as const;
export type Source = (typeof SOURCES)[number];

const SHORT: Record<string, Source> = { ig: "instagram", tt: "tiktok", fb: "facebook", wa: "whatsapp", yt: "youtube" };
const SITES: [RegExp, Source][] = [
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "facebook"],
  [/(^|\.)(reddit\.com|redd\.it)$/, "reddit"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, "whatsapp"],
  [/(^|\.)google\.[a-z.]+$/, "google"],
];

export const isSource = (v: unknown): v is Source => SOURCES.includes(v as Source);

export function findSource(search: string, referrer: string, host: string): Source {
  const utm = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase();
  if (utm) return SHORT[utm] ?? (isSource(utm) ? utm : "other");
  let from = "";
  try {
    from = new URL(referrer).hostname;
  } catch {
    return "direct";
  }
  if (from === host || from.replace(/^www\./, "") === host.replace(/^www\./, "")) return "direct";
  return SITES.find(([site]) => site.test(from))?.[1] ?? "other";
}

const KEY = "pd-source";

/** The first page of the visit decides. It is forgotten when the tab closes. */
export function visitSource(): Source {
  try {
    const saved = sessionStorage.getItem(KEY);
    if (isSource(saved)) return saved;
  } catch {
    // Storage is blocked. Work it out from this page.
  }
  const source = findSource(location.search, document.referrer, location.hostname);
  try {
    sessionStorage.setItem(KEY, source);
  } catch {
    // Same as above.
  }
  return source;
}
