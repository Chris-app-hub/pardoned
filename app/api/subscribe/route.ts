import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { visitorIp, waitFor } from "@/lib/limit";
import { PLAN_IDS } from "@/lib/offer";
import { isSource } from "@/lib/source";
import { sendWelcome } from "@/lib/welcome";

/**
 * Waitlist signup. Saves the person in Mailchimp with tags, so the launch
 * offer can be matched to them later:
 *   waitlist + traveler | business + lang-en | lang-es
 *   + from-instagram | from-tiktok | ... (see lib/source.ts)
 *   + plan-semilla | plan-local | plan-vecino when a business picked one
 *
 * Everyone gets the welcome email once (see lib/welcome.ts). After it is sent
 * the person gets the tag "welcomed", so joining again never sends another.
 *
 * Errors go back as a short code. Mailchimp's own message is only logged,
 * and never with the person's email.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const fail = (code: "invalid_email" | "invalid_name" | "server", status: number) =>
  NextResponse.json({ error: code }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("invalid_email", 400);
  }
  if (!body || typeof body !== "object") return fail("invalid_email", 400);

  // Hidden field that people never see. Bots fill it, so pretend it worked.
  if (body.website) return NextResponse.json({ success: true });

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !EMAIL.test(email)) return fail("invalid_email", 400);

  const type = body.type === "business" ? "business" : "traveler";
  const lang = body.lang === "es" ? "es" : "en";
  const plan = type === "business" ? PLAN_IDS.find((p) => p === body.plan) : undefined;
  const source = isSource(body.source) ? body.source : undefined;
  const businessName =
    typeof body.businessName === "string" ? body.businessName.trim().slice(0, 120) : "";
  if (type === "business" && !businessName) return fail("invalid_name", 400);

  // Only signups that would reach Mailchimp count, so typos are free.
  const wait = waitFor(visitorIp(req.headers));
  if (wait) {
    console.warn("waitlist: too many signups from one connection");
    return NextResponse.json({ error: "too_many" }, { status: 429, headers: { "Retry-After": String(wait) } });
  }

  const apiKey = process.env.MAILCHIMP_API_KEY ?? process.env.mailchimp_api_key;
  const listId = process.env.MAILCHIMP_AUDIENCE_ID ?? process.env.mailchimp_audience_id;
  // The data center is the end of the key: "abc123-us11" -> "us11"
  const dc = apiKey?.split("-").pop();
  if (!apiKey || !listId || !dc) {
    console.error("waitlist: Mailchimp key or audience id is missing");
    return fail("server", 500);
  }

  const id = createHash("md5").update(email.toLowerCase()).digest("hex");
  const member = `https://${dc}.api.mailchimp.com/3.0/lists/${listId}/members/${id}`;
  const call = (url: string, method: string, data: unknown) =>
    fetch(url, {
      method,
      headers: { Authorization: `apikey ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(8000),
    });

  // Saved in Vercel as "Resend_API_Key".
  const welcomeKey = (process.env.RESEND_API_KEY ?? process.env.Resend_API_Key)?.trim();

  try {
    // Not on the list yet (404), or on it without the "welcomed" tag. If
    // Mailchimp doesn't answer clearly, send nothing.
    const needsWelcome = welcomeKey
      ? await fetch(`${member}?fields=tags`, { headers: { Authorization: `apikey ${apiKey}` }, signal: AbortSignal.timeout(4000) })
          .then(async (r) => {
            if (r.status === 404) return true;
            const tags: unknown = r.ok ? (await r.json())?.tags : null;
            return Array.isArray(tags) && !tags.some((t) => t?.name === "welcomed");
          })
          .catch(() => false)
      : false;

    // Creates new people and leaves existing ones as they are.
    let res = await call(member, "PUT", {
      email_address: email,
      status_if_new: "subscribed",
      language: lang,
    });
    let data = await res.json();

    // Someone who left before is asking to come back. Mailchimp only allows
    // that after they confirm by email ("pending" sends that email).
    if (res.ok && (data.status === "unsubscribed" || data.status === "archived")) {
      const status = data.status === "archived" ? "subscribed" : "pending";
      res = await call(member, "PUT", { email_address: email, status_if_new: status, status });
      data = await res.json();
    }

    if (!res.ok) {
      console.error("waitlist: Mailchimp said", res.status, data?.title);
      return data?.title === "Invalid Resource" ? fail("invalid_email", 400) : fail("server", 502);
    }

    // "cleaned" means emails to this address bounce.
    if (data.status === "cleaned") return fail("invalid_email", 400);

    // Only the newest plan stays active if they sign up again with another one.
    const tags = ["waitlist", type, `lang-${lang}`].map((name) => ({ name, status: "active" }));
    if (source) tags.push({ name: `from-${source}`, status: "active" });
    if (plan) PLAN_IDS.forEach((p) => tags.push({ name: `plan-${p}`, status: p === plan ? "active" : "inactive" }));
    const extras = [call(`${member}/tags`, "POST", { tags })];
    if (businessName && type === "business") {
      extras.push(call(`${member}/notes`, "POST", { note: `Business: ${businessName}` }));
    }
    // The signup is already saved, so a failed tag is logged, not shown.
    for (const r of await Promise.allSettled(extras)) {
      if (r.status === "rejected" || !r.value.ok) {
        console.error("waitlist: saved, but a tag or note failed");
      }
    }

    if (welcomeKey && needsWelcome && data.status === "subscribed") {
      // They are on the list either way, so a failed email is logged, not shown.
      try {
        await sendWelcome(welcomeKey, email, id, type, lang);
        const done = await call(`${member}/tags`, "POST", { tags: [{ name: "welcomed", status: "active" }] });
        if (!done.ok) console.error("waitlist: welcome email sent, but the welcomed tag failed");
      } catch (e) {
        console.error("waitlist: saved, but the welcome email or its tag failed", e instanceof Error ? e.message : "unknown");
      }
    }

    return NextResponse.json({ success: true, confirm: data.status === "pending" });
  } catch (err) {
    console.error("waitlist: request failed", err instanceof Error ? err.name : "unknown");
    return fail("server", 502);
  }
}
