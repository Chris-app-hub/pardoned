import type { Lang } from "./copy";
import { CONTACT_EMAIL, LEGAL_UPDATED, OFFER } from "./offer";

/**
 * Privacy policy and terms for THIS WEBSITE AND WAITLIST only. The app has its
 * own (src/i18n/legal.ts in the app repo). Written from what the code does:
 * the form sends email, type, language and business name to Mailchimp, the site
 * runs on Vercel, and there are no analytics or tracking cookies. If that
 * changes, change this first.
 *
 * DRAFT: have a Puerto Rico lawyer review both before the paid launch, and add
 * the company's legal name and address once the LLC is registered.
 */

export interface LegalSection { id?: string; heading: string; body: string[] }
export interface LegalDoc { title: string; intro: string; sections: LegalSection[] }

const T = OFFER.travelerFreeMonths;
const B = OFFER.businessFreeMonths;
const P = OFFER.businessPlans;
const enM = (n: number) => `${n} month${n === 1 ? "" : "s"}`;
const esM = (n: number) => `${n} ${n === 1 ? "mes" : "meses"}`;

const privacyEn: LegalDoc = {
  title: "Privacy policy",
  intro: "This page covers padonde.co and the waitlist. The short version: we keep your email so we can tell you about PaDonde, and we never sell it.",
  sections: [
    { heading: "Who we are", body: [
      "PaDonde is run by its founders in Puerto Rico. The company is being formed. When it is registered, its legal name and address will appear here.",
      `Write to us about your information at ${CONTACT_EMAIL}.`,
    ] },
    { heading: "What we collect", body: [
      "From the waitlist form: your email, whether you join as a traveler or a business, your language, the date you joined, the kind of place that sent you here (for example, Instagram or a friend's link) and, if you join as a business, the business name and the plan that interests you.",
      "From our emails: our email provider tells us if an email was delivered, opened or clicked, and records the unsubscribe requests.",
      "From your visit: our hosting provider receives your IP address and basic browser information, as any website does, to show you the page and keep it safe.",
      "We count visits with Vercel Web Analytics: pages seen, country, type of device and the site that sent you. It does not use cookies and it does not tell us who you are. We do not use advertising trackers or tracking cookies on this website. We do not ask for your location or your card.",
    ] },
    { heading: "What we use it for", body: [
      "To tell you when PaDonde launches, send you news about it, give you your free months and, if you have a business, talk to you about your listing.",
    ] },
    { heading: "Who we share it with", body: [
      "Mailchimp (Intuit) keeps the waitlist and sends our news. Resend sends the welcome email when you join. Vercel hosts this website and counts its visits. Zoho handles the emails you write to us. They handle this information to give us their service, and they may store it in the United States or other countries.",
      "We do not sell or rent your information. We would share it with authorities only when the law requires it.",
    ] },
    { heading: "See, correct or delete your information", body: [
      `Write to ${CONTACT_EMAIL} from the email you used and tell us what you want to see, correct or delete. We answer within 30 days.`,
      "Every email we send has an unsubscribe link. If you ask us to delete your information, we lose the record of your free months too.",
    ] },
    { heading: "How long we keep it", body: [
      "Until you ask us to delete it, or until we no longer need it to run the waitlist and the launch offer.",
    ] },
    { heading: "Children", body: [
      `The waitlist is not for children under 13, and we do not knowingly collect their information. If a child joined, write to ${CONTACT_EMAIL} and we will delete it.`,
    ] },
    { heading: "Changes to this policy", body: [
      "If we change this policy, we will post the new version here with the date it takes effect. If the change is important, we will email the waitlist before it takes effect.",
      `This version takes effect on ${LEGAL_UPDATED.en}.`,
    ] },
  ],
};

const privacyEs: LegalDoc = {
  title: "Política de privacidad",
  intro: "Esta página cubre padonde.co y la lista de espera. En corto: guardamos tu email para contarte de PaDonde, y nunca lo vendemos.",
  sections: [
    { heading: "Quiénes somos", body: [
      "PaDonde lo operan sus fundadores en Puerto Rico. La compañía está en proceso de formarse. Cuando esté registrada, su nombre legal y dirección aparecerán aquí.",
      `Para cualquier asunto sobre tu información, escribe a ${CONTACT_EMAIL}.`,
    ] },
    { heading: "Qué recogemos", body: [
      "Del formulario: tu email, si te unes como viajero o negocio, tu idioma, la fecha en que te uniste, el tipo de sitio que te trajo aquí (por ejemplo, Instagram o el enlace de un pana) y, si eres un negocio, el nombre del negocio y el plan que te interesa.",
      "De nuestros emails: el proveedor nos dice si un email llegó, si se abrió o si le dieron clic, y guarda las solicitudes de baja.",
      "De tu visita: el proveedor que aloja la página recibe tu dirección IP e información básica del navegador, como en cualquier página web, para mostrarla y mantenerla segura.",
      "Contamos las visitas con Vercel Web Analytics: páginas vistas, país, tipo de equipo y el sitio que te trajo. No usa cookies y no nos dice quién eres. No usamos rastreadores de anuncios ni cookies de rastreo en esta página. No te pedimos tu ubicación ni tu tarjeta.",
    ] },
    { heading: "Para qué la usamos", body: [
      "Para avisarte cuando lance PaDonde, enviarte noticias sobre PaDonde, darte tus meses gratis y, si tienes un negocio, hablar contigo sobre tu página.",
    ] },
    { heading: "Con quién la compartimos", body: [
      "Mailchimp (Intuit) guarda la lista y envía nuestras noticias. Resend envía el email de bienvenida cuando te unes. Vercel aloja esta página y cuenta sus visitas. Zoho maneja los emails que nos escribes. Manejan esta información para darnos su servicio y pueden guardarla en Estados Unidos u otros países.",
      "No vendemos ni alquilamos tu información. Solo la compartiríamos con las autoridades cuando la ley lo exija.",
    ] },
    { heading: "Ver, corregir o borrar tu información", body: [
      `Escribe a ${CONTACT_EMAIL} desde el email que usaste y dinos qué quieres ver, corregir o borrar. Contestamos en 30 días o menos.`,
      "Todos nuestros emails tienen un enlace para darte de baja. Si nos pides borrar tu información, también se pierde el récord de tus meses gratis.",
    ] },
    { heading: "Cuánto tiempo la guardamos", body: [
      "Hasta que nos pidas borrarla, o hasta que ya no la necesitemos para la lista y la oferta de lanzamiento.",
    ] },
    { heading: "Menores", body: [
      `La lista no es para menores de 13 años y no recogemos su información a sabiendas. Si un menor se unió, escribe a ${CONTACT_EMAIL} y la borramos.`,
    ] },
    { heading: "Cambios a esta política", body: [
      "Si cambiamos esta política, publicaremos la versión nueva aquí con la fecha en que entra en vigor. Si el cambio es importante, le avisaremos por email a la lista antes de esa fecha.",
      `Esta versión entra en vigor el ${LEGAL_UPDATED.es}.`,
    ] },
  ],
};

const termsEn: LegalDoc = {
  title: "Terms",
  intro: "These terms cover this website, the waitlist and the launch offer. The app will have its own terms.",
  sections: [
    { heading: "The waitlist", body: [
      "Joining is free and does not oblige you to buy anything. You must be at least 13. If you are a minor where you live, ask your parent or guardian first.",
      "Use an email that is yours. We may remove fake or automated signups.",
    ] },
    { id: "offer", heading: "The launch offer", body: [
      `Travelers who join before launch day get ${enM(T)} free of the paid traveler plan. We plan to charge about ${OFFER.travelerPricePerMonth} a month for it.`,
      `Local businesses: the Semilla plan is free. Businesses that join before launch day get ${enM(B)} free of Local (${P.local} a month) or Vecino (${P.vecino} a month), and keep the monthly price shown here on the day they joined for their first 12 paid months. The plan you pick on the waitlist only tells us your interest. You confirm or change it at launch.`,
      "What each plan includes is shown on this website as it is planned today. We will show the final list before you agree to pay. Paid placement in the app will be marked as sponsored.",
      "To use it, create your account with the same email you used here. It is one offer per person or business. It has no cash value and cannot be sold or passed to someone else.",
      "You do not need a card to join the waitlist. We will never charge you unless you choose a plan and agree to its price first. We will show you the price, the date of the first charge and how to cancel before you agree.",
      "Other prices are plans, not promises, and may change before launch. The free months and the first-year price for businesses that already joined will not.",
    ] },
    { heading: "Launch date", body: [
      "We are working to launch PaDonde, but we do not promise a date or a specific feature. If we never launch a paid plan, there is nothing to redeem and you owe nothing.",
    ] },
    { heading: "What you see here", body: [
      "Recordings show the app as it was when we made them. Screens marked as a preview show features we are still building, with sample content, and they may change. Places, hours and prices change. Beach numbers are typical conditions, not a live report, and are not a safety service. Check the flags, the signs and the National Weather Service before you get in the water.",
      "Showing a place does not mean it is our partner or that it endorses PaDonde.",
    ] },
    { heading: "Our content", body: [
      "The PaDonde name, logo, text and app screens are ours. Photos belong to their authors and are used under the licences on the photo credits page.",
    ] },
    { heading: "Responsibility and law", body: [
      "This website is offered as it is. As far as the law allows, we are not responsible for losses that come from using it. Nothing here takes away rights the law gives you as a consumer.",
      "The laws of Puerto Rico apply to these terms.",
    ] },
    { heading: "Changes and contact", body: [
      `If we change these terms, we will post the new version here with its date. Last updated ${LEGAL_UPDATED.en}. Questions: ${CONTACT_EMAIL}.`,
    ] },
  ],
};

const termsEs: LegalDoc = {
  title: "Términos",
  intro: "Estos términos cubren esta página, la lista de espera y la oferta de lanzamiento. La app tendrá sus propios términos.",
  sections: [
    { heading: "La lista de espera", body: [
      "Unirte es gratis y no te obliga a comprar nada. Tienes que tener al menos 13 años. Si eres menor de edad donde vives, pídele permiso primero a tu madre, padre o tutor.",
      "Usa un email que sea tuyo. Podemos quitar registros falsos o automáticos.",
    ] },
    { id: "offer", heading: "La oferta de lanzamiento", body: [
      `Los viajeros que se unan antes del día de lanzamiento reciben ${esM(T)} gratis del plan pago de viajero. Pensamos cobrarlo a unos ${OFFER.travelerPricePerMonth} al mes.`,
      `Negocios locales: el plan Semilla es gratis. Los negocios que se unan antes del día de lanzamiento reciben ${esM(B)} gratis de Local (${P.local} al mes) o Vecino (${P.vecino} al mes), y mantienen el precio mensual que aparece aquí el día que se unieron durante sus primeros 12 meses pagos. El plan que escoges en la lista solo nos dice tu interés. Lo confirmas o lo cambias cuando lancemos.`,
      "Lo que incluye cada plan aparece en esta página como está pensado hoy. Te enseñaremos la lista final antes de que aceptes pagar. Los puestos pagos en la app se marcarán como patrocinados.",
      "Para usarla, crea tu cuenta con el mismo email que usaste aquí. Es una oferta por persona o negocio. No tiene valor en efectivo y no se puede vender ni pasar a otra persona.",
      "No necesitas tarjeta para unirte a la lista. Nunca te cobraremos si no escoges un plan y aceptas su precio primero. Antes de que aceptes, te mostraremos el precio, la fecha del primer cobro y cómo cancelar.",
      "Los demás precios son planes, no promesas, y pueden cambiar antes del lanzamiento. Los meses gratis y el precio del primer año para los negocios que ya se unieron no cambian.",
    ] },
    { heading: "Fecha de lanzamiento", body: [
      "Estamos trabajando para lanzar PaDonde, pero no prometemos una fecha ni una función específica. Si nunca lanzamos un plan pago, no hay nada que redimir y no debes nada.",
    ] },
    { heading: "Lo que ves aquí", body: [
      "Las grabaciones muestran la app como estaba cuando las hicimos. Las pantallas marcadas como vista previa enseñan funciones que todavía estamos construyendo, con contenido de muestra, y pueden cambiar. Los sitios, horarios y precios cambian. Los números de las playas son condiciones típicas, no un reporte en vivo, y no son un servicio de seguridad. Fíjate en las banderas, los rótulos y el Servicio Nacional de Meteorología antes de meterte al agua.",
      "Que un sitio aparezca no significa que sea nuestro socio ni que respalde a PaDonde.",
    ] },
    { heading: "Nuestro contenido", body: [
      "El nombre, el logo, los textos y las pantallas de PaDonde son nuestros. Las fotos son de sus autores y se usan bajo las licencias que aparecen en los créditos de fotos.",
    ] },
    { heading: "Responsabilidad y ley", body: [
      "Esta página se ofrece tal como está. Hasta donde la ley lo permita, no somos responsables por pérdidas que surjan de usarla. Nada aquí te quita los derechos que la ley te da como consumidor.",
      "A estos términos les aplican las leyes de Puerto Rico.",
    ] },
    { heading: "Cambios y contacto", body: [
      `Si cambiamos estos términos, publicaremos la versión nueva aquí con su fecha. Última actualización: ${LEGAL_UPDATED.es}. Preguntas: ${CONTACT_EMAIL}.`,
    ] },
  ],
};

export const legal: Record<"privacy" | "terms", Record<Lang, LegalDoc>> = {
  privacy: { en: privacyEn, es: privacyEs },
  terms: { en: termsEn, es: termsEs },
};
