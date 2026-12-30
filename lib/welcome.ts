import { CONTACT_EMAIL, OFFER } from "./offer";

/**
 * The email people get right after they join the waitlist, sent with Resend.
 * It only goes out when the Resend key is set in Vercel. Mailchimp still keeps
 * the list. Nothing the person typed is put in it, so nobody can use the form
 * to send their own words to a stranger.
 */
type Who = "traveler" | "business";
type Lang = "en" | "es";
interface Text { subject: string; title: string; body: string[]; share?: string; sign: string; why: string; leave: string }

const T = OFFER.travelerFreeMonths;
const B = OFFER.businessFreeMonths;
const en = (n: number) => `${n} month${n === 1 ? "" : "s"}`;
const es = (n: number) => `${n} ${n === 1 ? "mes" : "meses"}`;

const TEXT: Record<Lang, Record<Who, Text>> = {
  en: {
    traveler: {
      subject: "You're on the PaDonde list",
      title: "You're in.",
      body: [
        `Thanks for joining PaDonde, the Puerto Rico guide made in Puerto Rico. When we launch, you get ${en(T)} of the paid plan free.`,
        "We'll email you when it's ready. Until then, forward this email to the friend who always asks \"so, where are we going?\"",
      ],
      share: "See PaDonde",
      sign: "The PaDonde team",
      why: "You got this email because someone joined the waitlist at padonde.co with this address.",
      leave: "Leave the list",
    },
    business: {
      subject: "Your business is on the PaDonde list",
      title: "Your business is on the list.",
      body: [
        `Thanks for signing up. If you choose the Local or Vecino plan when we launch, your first ${B === 1 ? "month is" : `${en(B)} are`} free.`,
        "We'll email you when it's time to set up your page. To be ready, keep these at hand: 5 good photos, your menu or prices, and your hours.",
      ],
      sign: "The PaDonde team",
      why: "You got this email because someone joined the waitlist at padonde.co with this address.",
      leave: "Leave the list",
    },
  },
  es: {
    traveler: {
      subject: "Ya estás en la lista de PaDonde",
      title: "Ya estás adentro.",
      body: [
        `Gracias por unirte a PaDonde, la guía de Puerto Rico hecha en Puerto Rico. Cuando lancemos, tienes ${es(T)} gratis del plan pago.`,
        "Te avisamos por email cuando esté lista. Mientras tanto, reenvíale este email a esa persona que siempre pregunta \"¿pa' dónde vamos?\"",
      ],
      share: "Ver PaDonde",
      sign: "El equipo de PaDonde",
      why: "Te llegó este email porque alguien se unió a la lista en padonde.co con esta dirección.",
      leave: "Salir de la lista",
    },
    business: {
      subject: "Tu negocio está en la lista de PaDonde",
      title: "Tu negocio está en la lista.",
      body: [
        `Gracias por anotarte. Si escoges el plan Local o Vecino cuando lancemos, ${B === 1 ? "tu primer mes es" : `tus primeros ${es(B)} son`} gratis.`,
        "Te avisamos por email cuando toque montar tu página. Para estar listo, ten a la mano: 5 buenas fotos, tu menú o precios y tu horario.",
      ],
      sign: "El equipo de PaDonde",
      why: "Te llegó este email porque alguien se unió a la lista en padonde.co con esta dirección.",
      leave: "Salir de la lista",
    },
  },
};

/** Mailchimp's own page to leave the list. */
const LEAVE = "https://padonde.us11.list-manage.com/unsubscribe?u=77b24856b083ae3fecd63939b&id=92f9c07dbe";

/** Friends who join from here are tagged from-friend in Mailchimp. */
const SHARE: Record<Lang, string> = { en: "https://padonde.co/?utm_source=friend", es: "https://padonde.co/es?utm_source=friend" };

export function welcomeEmail(who: Who, lang: Lang) {
  const t = TEXT[lang][who];
  const p = (s: string) => `<p style="margin:0 0 18px;font-size:17px;line-height:1.55;color:#1A1A18">${s}</p>`;
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${t.subject}</title></head>
<body style="margin:0;padding:0;background:#F7F4EF;font-family:'DM Sans',Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F4EF"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px">
<tr><td style="padding:0 8px 20px;font-size:22px;font-weight:700;color:#0F6B4D">PaDonde</td></tr>
<tr><td style="background:#ffffff;border-radius:24px;padding:32px 28px 14px">
<h1 style="margin:0 0 18px;font-size:28px;line-height:1.2;color:#1A1A18">${t.title}</h1>
${t.body.map(p).join("\n")}
${t.share ? `<p style="margin:0 0 24px"><a href="${SHARE[lang]}" style="display:inline-block;background:#15805D;color:#ffffff;text-decoration:none;font-size:17px;font-weight:600;padding:13px 24px;border-radius:999px">${t.share}</a></p>` : ""}
${p(t.sign)}
</td></tr>
<tr><td style="padding:20px 8px 0;font-size:14px;line-height:1.5;color:#5C5C57">${t.why} <a href="${LEAVE.replace(/&/g, "&amp;")}" style="color:#0F6B4D">${t.leave}</a></td></tr>
</table></td></tr></table></body></html>`;
  const text = [t.title, ...t.body, ...(t.share ? [`${t.share}: ${SHARE[lang]}`] : []), t.sign, `${t.why} ${t.leave}: ${LEAVE}`].join("\n\n");
  return { subject: t.subject, html, text };
}

/** `id` is the person's Mailchimp id, so asking twice in a day still sends one email. */
export async function sendWelcome(key: string, to: string, id: string, who: Who, lang: Lang): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `welcome-${id}` },
    body: JSON.stringify({
      from: `PaDonde <${CONTACT_EMAIL}>`,
      to: [to],
      reply_to: CONTACT_EMAIL,
      headers: { "List-Unsubscribe": `<${LEAVE}>` },
      ...welcomeEmail(who, lang),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend said ${res.status}`);
}
