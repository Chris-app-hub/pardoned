import { OFFER } from "./offer";

export type Lang = "en" | "es";

const T = OFFER.travelerFreeMonths;
const B = OFFER.businessFreeMonths;
const months = (n: number, lang: Lang) =>
  lang === "en" ? `${n} month${n === 1 ? "" : "s"}` : `${n} ${n === 1 ? "mes" : "meses"}`;

const en = {
  meta: {
    title: "PaDonde: the Puerto Rico guide made in Puerto Rico",
    description: `Real places, road trips and beaches, picked by people who live here. Join the waitlist and get ${months(T, "en")} free at launch.`,
  },
  nav: { join: "Join the waitlist", joinShort: "Join", other: "Español", otherLabel: "Ver en español", home: "PaDonde home", skip: "Skip to content" },
  hero: {
    title: "¿Pa' dónde vamos?",
    tagline: "Let the island answer.",
    body: "PaDonde is a Puerto Rico guide made in Puerto Rico. Pick your days, your budget and your vibe, and it builds the route.",
    offer: `Join now, get ${months(T, "en")} free when we launch.`,
  },
  form: {
    legend: "I am joining as",
    traveler: "Traveler",
    business: "Business",
    email: "Email",
    emailPlaceholder: "you@email.com",
    businessName: "Business name",
    businessPlaceholder: "Your spot",
    submit: "Join the waitlist",
    sending: "Joining…",
    note: "No card needed. Unsubscribe anytime.",
    privacy: "Privacy policy",
    okTitle: "You're on the list.",
    okTraveler: `Your ${months(T, "en")} free are saved to this email.`,
    okBusiness: `Your ${B === 1 ? "free month is" : `${B} free months are`} saved to this email. We'll write to you about your listing.`,
    confirm: "One more step: open the email we just sent you and confirm.",
    share: "Share PaDonde",
    copied: "Link copied",
    shareText: "A Puerto Rico guide made in Puerto Rico. Join the waitlist:",
    errEmail: "That email doesn't look right. Check it and try again.",
    errName: "Add your business name.",
    errServer: "We couldn't save that. Try again in a minute, or write to",
  },
  places: { label: "Real places already in PaDonde" },
  demos: {
    title: "See it work.",
    body: "This is the real app, recorded on screen. More than 90 places are already inside.",
    play: "Play video",
    pause: "Pause video",
    items: [
      { id: "trip", title: "Build a road trip", body: "Choose 1 to 7 days, your budget and the towns you want. You get each day laid out, with drive times and an estimated total.", alt: "Screen recording: choosing three days, a foodie vibe and three regions, then the finished trip appears day by day." },
      { id: "ask", title: "Ask the island", body: "Type what you're craving. Our team's picks come back with the places to go.", alt: "Screen recording: typing best mofongo and getting a written answer with restaurants." },
      { id: "beaches", title: "Choose your beach", body: "See typical waves, wind and rip current risk before you pack the car. Always check the flags and signs when you get there.", alt: "Screen recording: scrolling beaches, saving Playa Flamenco and opening its page." },
    ],
  },
  offer: {
    title: "Early people get the good deal.",
    traveler: { who: "Travelers", big: String(T), unit: T === 1 ? "month free" : "months free", body: `On the paid plan, planned at about ${OFFER.travelerPricePerMonth} a month. The basic guide stays free.` },
    business: { who: "Local businesses", big: String(B), unit: B === 1 ? "month free" : "months free", body: `On any business plan. Plans are planned to start at ${OFFER.businessPriceFrom} a month.` },
    fine: "Join before launch day. We never charge you unless you choose a plan first.",
    terms: "Offer terms",
  },
  business: {
    title: "Fill your slow Tuesday.",
    body: "Travelers come to PaDonde to decide where to go next. Be one of the places they find.",
    points: [
      "Your photos, hours and story on your own page",
      "Buttons to call you, visit your website and get directions",
      "We set it up with you, in person, in Spanish or English",
    ],
    alt: "The PaDonde page of a restaurant in Old San Juan, with photos, price and details.",
    caption: "Example: a place page in the app",
    submit: "Save my free month",
  },
  founder: {
    quote: "I've lived in Puerto Rico my whole life. I got tired of people wasting hours figuring out where to go and missing the best spots. So I'm building a real island guide, made by someone who actually knows it.",
    name: "Christian",
    role: "Founder of PaDonde",
  },
  faq: {
    title: "Questions",
    items: [
      { q: "When does it launch?", a: "We're finishing the app now. The waitlist hears the date first." },
      { q: "Is it free?", a: `The basic guide is free. A paid plan with extras is planned at about ${OFFER.travelerPricePerMonth} a month. Waitlist members get ${months(T, "en")} of it free.` },
      { q: "Will I be charged when the free months end?", a: "Only if you choose to keep the paid plan. Joining the waitlist never asks for a card." },
      { q: "Is it only for tourists?", a: "No. It's for locals too: weekend plans, staycations and towns you haven't explored yet." },
      { q: "Does it work in Spanish?", a: "Yes. The whole app is in English and Spanish, and you can switch anytime." },
      { q: "Can my business be listed?", a: `Yes. Join as a business and we'll write to you. You also get ${months(B, "en")} free at launch.` },
    ],
  },
  final: { title: "Be there on day one.", body: `Join the waitlist and keep your ${months(T, "en")} free.` },
  footer: { made: "Made in Puerto Rico", privacy: "Privacy", terms: "Terms", credits: "Photo credits", contact: "Contact" },
  creditsPage: { title: "Photo credits", intro: "Thank you to the photographers. Photos are cropped to fit. Photos inside the app recordings that are not listed here come from Unsplash.", by: "Photo by" },
  legal: { updated: "Last updated", back: "Back to PaDonde" },
};

export type Copy = typeof en;

const es: Copy = {
  meta: {
    title: "PaDonde: la guía de Puerto Rico hecha en Puerto Rico",
    description: `Sitios reales, road trips y playas, escogidos por gente de aquí. Únete a la lista y recibe ${months(T, "es")} gratis cuando lancemos.`,
  },
  nav: { join: "Únete a la lista", joinShort: "Únete", other: "English", otherLabel: "View in English", home: "Inicio de PaDonde", skip: "Ir al contenido" },
  hero: {
    title: "¿Pa' dónde vamos?",
    tagline: "Que la isla responda.",
    body: "PaDonde es una guía de Puerto Rico hecha en Puerto Rico. Escoge tus días, tu presupuesto y tu vibra, y te arma la ruta.",
    offer: `Únete ahora y recibe ${months(T, "es")} gratis cuando lancemos.`,
  },
  form: {
    legend: "Me uno como",
    traveler: "Viajero",
    business: "Negocio",
    email: "Email",
    emailPlaceholder: "tu@email.com",
    businessName: "Nombre del negocio",
    businessPlaceholder: "Tu negocio",
    submit: "Únete a la lista",
    sending: "Guardando…",
    note: "Sin tarjeta. Te das de baja cuando quieras.",
    privacy: "Política de privacidad",
    okTitle: "Ya estás en la lista.",
    okTraveler: `Tus ${months(T, "es")} gratis quedaron guardados con este email.`,
    okBusiness: `${B === 1 ? "Tu mes gratis quedó guardado" : `Tus ${B} meses gratis quedaron guardados`} con este email. Te escribimos para hablar de tu página.`,
    confirm: "Falta un paso: abre el email que te acabamos de enviar y confirma.",
    share: "Comparte PaDonde",
    copied: "Enlace copiado",
    shareText: "Una guía de Puerto Rico hecha en Puerto Rico. Únete a la lista:",
    errEmail: "Ese email no se ve bien. Revísalo y trata otra vez.",
    errName: "Escribe el nombre de tu negocio.",
    errServer: "No pudimos guardarlo. Trata otra vez en un minuto o escribe a",
  },
  places: { label: "Sitios reales que ya están en PaDonde" },
  demos: {
    title: "Míralo funcionar.",
    body: "Esta es la app real, grabada en pantalla. Ya tiene más de 90 sitios adentro.",
    play: "Reproducir video",
    pause: "Pausar video",
    items: [
      { id: "trip", title: "Arma tu road trip", body: "Escoge de 1 a 7 días, tu presupuesto y los pueblos que quieras. Te sale cada día organizado, con el tiempo guiando y un total estimado.", alt: "Grabación de pantalla: se escogen tres días, vibra foodie y tres regiones, y aparece el viaje día por día." },
      { id: "ask", title: "Pregúntale a la isla", body: "Escribe lo que se te antoja. Te salen las recomendaciones de nuestro equipo y los sitios a donde ir.", alt: "Grabación de pantalla: se escribe mejor mofongo y sale una respuesta con restaurantes." },
      { id: "beaches", title: "Escoge tu playa", body: "Mira las olas, el viento y el riesgo de resaca típicos antes de montarte en el carro. Al llegar, fíjate siempre en las banderas y los rótulos.", alt: "Grabación de pantalla: se ven varias playas, se guarda Playa Flamenco y se abre su página." },
    ],
  },
  offer: {
    title: "El que llega temprano sale mejor.",
    traveler: { who: "Viajeros", big: String(T), unit: T === 1 ? "mes gratis" : "meses gratis", body: `Del plan pago, que pensamos poner a unos ${OFFER.travelerPricePerMonth} al mes. La guía básica sigue gratis.` },
    business: { who: "Negocios locales", big: String(B), unit: B === 1 ? "mes gratis" : "meses gratis", body: `De cualquier plan de negocio. Pensamos empezar en ${OFFER.businessPriceFrom} al mes.` },
    fine: "Únete antes del día de lanzamiento. Nunca te cobramos si no escoges un plan primero.",
    terms: "Términos de la oferta",
  },
  business: {
    title: "Llena ese martes flojo.",
    body: "La gente abre PaDonde para decidir a dónde ir. Que tu negocio sea uno de los que encuentran.",
    points: [
      "Tus fotos, tu horario y tu historia en tu propia página",
      "Botones para llamarte, ver tu página web y llegar",
      "Lo montamos contigo, en persona, en español o inglés",
    ],
    alt: "La página en PaDonde de un restaurante del Viejo San Juan, con fotos, precio y detalles.",
    caption: "Ejemplo: la página de un sitio en la app",
    submit: "Guarda mi mes gratis",
  },
  founder: {
    quote: "He vivido en Puerto Rico toda mi vida. Me cansé de ver gente perder horas buscando a dónde ir y perderse los mejores sitios. Por eso estoy creando una guía real de la isla, hecha por alguien que sí la conoce.",
    name: "Christian",
    role: "Fundador de PaDonde",
  },
  faq: {
    title: "Preguntas",
    items: [
      { q: "¿Cuándo sale?", a: "Estamos terminando la app. La lista se entera de la fecha primero." },
      { q: "¿Es gratis?", a: `La guía básica es gratis. Pensamos tener un plan pago con extras a unos ${OFFER.travelerPricePerMonth} al mes. Los de la lista reciben ${months(T, "es")} gratis.` },
      { q: "¿Me van a cobrar cuando se acaben los meses gratis?", a: "Solo si decides quedarte con el plan pago. Para unirte a la lista nunca pedimos tarjeta." },
      { q: "¿Es solo para turistas?", a: "No. También es para los de aquí: planes de fin de semana, staycations y pueblos que no has explorado." },
      { q: "¿Funciona en español?", a: "Sí. Toda la app está en español e inglés, y cambias cuando quieras." },
      { q: "¿Puedo poner mi negocio?", a: `Sí. Únete como negocio y te escribimos. También recibes ${months(B, "es")} gratis cuando lancemos.` },
    ],
  },
  final: { title: "Llega desde el primer día.", body: `Únete a la lista y guarda tus ${months(T, "es")} gratis.` },
  footer: { made: "Hecho en Puerto Rico", privacy: "Privacidad", terms: "Términos", credits: "Créditos de fotos", contact: "Contacto" },
  creditsPage: { title: "Créditos de fotos", intro: "Gracias a los fotógrafos. Las fotos están recortadas. Las fotos dentro de las grabaciones de la app que no aparecen aquí son de Unsplash.", by: "Foto de" },
  legal: { updated: "Última actualización", back: "Volver a PaDonde" },
};

export const copy: Record<Lang, Copy> = { en, es };

/** "/" + path in English, "/es" + path in Spanish. */
export const href = (lang: Lang, path = "") => (lang === "en" ? path || "/" : `/es${path}`);
