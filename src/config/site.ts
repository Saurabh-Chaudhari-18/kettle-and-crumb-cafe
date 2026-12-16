/**
 * Site-wide copy and links. Every value can be overridden with a NEXT_PUBLIC_*
 * variable in `.env.local` (and in Vercel → Environment Variables), so the same
 * code can be rebranded for a real café without touching components.
 */

function env(key: string, fallback: string): string {
  const v = process.env[key];
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : fallback;
}

/** No trailing slash. */
export const SITE_URL = env('NEXT_PUBLIC_SITE_URL', 'http://localhost:3000').replace(/\/$/, '');

export const siteConfig = {
  businessName: env('NEXT_PUBLIC_BUSINESS_NAME', 'Kettle & Crumb'),
  tagline: env('NEXT_PUBLIC_TAGLINE', 'Slow coffee, warm food, good company.'),
  description: env(
    'NEXT_PUBLIC_SITE_DESCRIPTION',
    'A neighbourhood café with specialty coffee, all-day breakfast and wood-fired pizza. Scan the QR on your table to order, or book a table on WhatsApp.',
  ),
  /** True for the portfolio demo: shows the demo banner and keeps search engines away. */
  isDemo: env('NEXT_PUBLIC_IS_DEMO', 'true') === 'true',

  phoneE164: env('NEXT_PUBLIC_PHONE_E164', '+917972637505'),
  phoneDisplay: env('NEXT_PUBLIC_PHONE_DISPLAY', '+91 79726 37505'),
  /** Digits only, no + (for wa.me links). Orders and bookings are sent here. */
  whatsappDigits: env('NEXT_PUBLIC_WHATSAPP_DIGITS', '917972637505'),
  emailContact: env('NEXT_PUBLIC_EMAIL_CONTACT', 'saurabh@saurabhbuilds.co.in'),

  addressDisplay: env('NEXT_PUBLIC_ADDRESS_DISPLAY', 'Demo address · Baner, Pune'),
  mapsLink: env('NEXT_PUBLIC_MAPS_URL', 'https://www.google.com/maps/search/?api=1&query=Baner%2C%20Pune'),

  hoursLine1: env('NEXT_PUBLIC_HOURS_LINE1', 'Open every day'),
  hoursLine2: env('NEXT_PUBLIC_HOURS_LINE2', '8:00 am – 11:00 pm'),
  /** First and last bookable slot, 24h "HH:MM". */
  bookingFirstSlot: env('NEXT_PUBLIC_BOOKING_FIRST_SLOT', '08:00'),
  bookingLastSlot: env('NEXT_PUBLIC_BOOKING_LAST_SLOT', '22:00'),

  instagram: env('NEXT_PUBLIC_SOCIAL_INSTAGRAM', 'https://instagram.com'),
  themeColor: env('NEXT_PUBLIC_THEME_COLOR', '#2B1D16'),

  /** Who built the demo (shown in the banner and footer). */
  builtBy: {
    name: 'Saurabh Builds',
    url: 'https://saurabhbuilds.co.in/work-with-me',
  },
};

export const currency = (n: number) => `₹${n.toLocaleString('en-IN')}`;
