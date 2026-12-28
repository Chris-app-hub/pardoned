/**
 * Limits how many signups one internet connection can send, so a bot cannot
 * fill Mailchimp. Friends on the same Wi-Fi share a connection, so it is not
 * set too low. The count lives in this server's memory: it starts over when
 * the server restarts, and each copy of the server counts by itself.
 */
export const LIMIT = 10;
export const WINDOW_MS = 10 * 60 * 1000;

const seen = new Map<string, { count: number; until: number }>();

/** One home gets a whole block of new-style (IPv6) addresses, so count the block. */
const connection = (ip: string) => (ip.includes(":") && !ip.includes(".") ? ip.split(":").slice(0, 4).join(":") : ip);

/** Vercel sets x-real-ip itself, so a visitor cannot fake it. */
export const visitorIp = (headers: Headers) =>
  headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

/** Counts one try. Gives 0 when it is allowed, or the seconds left to wait. */
export function waitFor(ip: string, now = Date.now()): number {
  if (seen.size > 5000) for (const [k, v] of seen) if (v.until <= now) seen.delete(k);
  const key = connection(ip);
  const entry = seen.get(key);
  if (!entry || entry.until <= now) {
    seen.set(key, { count: 1, until: now + WINDOW_MS });
    return 0;
  }
  entry.count += 1;
  return entry.count > LIMIT ? Math.ceil((entry.until - now) / 1000) : 0;
}
