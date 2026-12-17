/* ═══════════════════════════════════════════════════════
   MAXI BARGAS — CONFIGURACIÓN CENTRAL
   Único lugar para datos comerciales y de marca.
   Cambiar un valor acá lo actualiza en todo el sitio.
   ═══════════════════════════════════════════════════════ */

export const siteUrl = 'https://maxibargas.com';

/* ── MARCA ── */
export const brand = {
  name: 'Maxi Bargas',
  // Perfil público (Design System "Maxi Bargas"). Nunca "licenciado", "fisioterapeuta" ni "médico".
  role: 'Entrenador personal y kinesiólogo',
  promise: 'Te ayudo a ponerte fuerte y en forma con una hora de entrenamiento, una alimentación que puedas sostener, hábitos saludables y una mentalidad que te hace constante.',
  method: 'Kine4Life',
  train: 'Train4Life',
  consultorio: 'Solymar',
  city: 'Ciudad de la Costa',
  country: 'Uruguay',
  countryCode: 'UY',
  locale: 'es_UY',
} as const;

/* ── CONTACTO ── */
export const contact = {
  email: 'maxibargas31@gmail.com',
  whatsapp: {
    e164: '59891364790', // formato internacional sin "+" ni 0 inicial (lo usa wa.me)
    display: '091 364 790',
  },
} as const;

/** Genera el link de WhatsApp. Es el ÚNICO lugar donde se arma una URL wa.me. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${contact.whatsapp.e164}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Mensajes predefinidos de WhatsApp. */
export const whatsappMessages = {
  evaluacionInicial: 'Hola Maxi, quiero coordinar una evaluación inicial.',
  trainingInfo: 'Hola Maxi, quiero info sobre Train4Life.',
  procesoKine4life: 'Hola Maxi, quiero saber más sobre el Proceso Kine4Life.',
} as const;

/* ── RESERVAS ── */
export const booking = {
  calendly: {
    masaje: 'https://calendly.com/maxibargas31/masaje-terapeutico',
  },
} as const;

/* ── SERVICIOS ── */
export const services = {
  masaje: {
    name: 'Masaje Terapéutico',
    price: '$1.500',
    duration: '60 minutos',
    booking: booking.calendly.masaje,
  },
} as const;

/* ── SEO POR DEFECTO ── */
export const seo = {
  defaultTitle: 'Maxi Bargas — Entrenador personal y kinesiólogo · Ciudad de la Costa',
  defaultDescription: 'Te ayudo a ponerte fuerte y en forma con una hora de entrenamiento, una alimentación que puedas sostener, hábitos saludables y una mentalidad que te hace constante. Ciudad de la Costa, presencial y online.',
} as const;

/* ── NAVEGACIÓN ── */
// Menú principal: los dos caminos primero. Blog fuera del menú hasta que tenga artículos.
export const navMain = [
  { label: 'Train4Life', href: '/train4life' },
  { label: 'Kine4Life', href: '/kine4life' },
  { label: 'Sobre mí', href: '/sobre-mi' },
  { label: 'Contacto', href: '/contacto' },
] as const;

/* ── DESTINOS DE LOS CTA ── */
export const cta = {
  // CTA principal de la marca: la persona no necesita saber qué servicio busca.
  contame: '/contacto#contame',
  // Formulario con el interés ya elegido
  empezarTrain: '/contacto?interes=train4life#contame',
  empezarKine: '/contacto?interes=kine4life#contame',
  whatsapp: whatsappLink(),
  training: whatsappLink(whatsappMessages.trainingInfo),
  // No existe todavía un evento de Calendly para evaluación: por ahora va a WhatsApp.
  evaluacion: whatsappLink(whatsappMessages.evaluacionInicial),
  masaje: booking.calendly.masaje,
  procesoKine: whatsappLink(whatsappMessages.procesoKine4life),
} as const;

/* ── REDES ── */
export const social = {
  instagram: { handle: '@maxibargas31', url: 'https://www.instagram.com/maxibargas31/' },
  kine4life: { handle: '@kine4life.uy', url: 'https://www.instagram.com/kine4life.uy/' },
} as const;
