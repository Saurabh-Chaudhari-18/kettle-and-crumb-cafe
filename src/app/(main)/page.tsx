import Link from 'next/link';
import { Clock, MapPin, MessageCircle, Phone, QrCode, Send, ShoppingBag, Wifi, PawPrint, Plug, Trees } from 'lucide-react';
import Photo from '@/components/Photo';
import DietMark from '@/components/DietMark';
import AddToOrder from '@/components/AddToOrder';
import { menuItems } from '@/data/menuData';
import { currency, siteConfig } from '@/config/site';
import { whatsappLink } from '@/lib/whatsapp';

const signature = menuItems.filter((m) => m.signature);

const STEPS = [
  { icon: QrCode, title: 'Scan the table QR', body: 'Every table has a QR card. Scan it and the menu opens with your table number already filled in.' },
  { icon: ShoppingBag, title: 'Pick what you like', body: 'Browse photos, veg marks and prices, add items, and leave a note for the kitchen.' },
  { icon: Send, title: 'Send on WhatsApp', body: 'Your order lands on our WhatsApp, ready to make. No app, no login, no delivery-app commission.' },
];

const OFFERS = [
  { when: 'Mon – Fri · 8 – 11 am', title: 'Breakfast combo', body: 'Any breakfast plate with a hot coffee for ₹399.' },
  { when: 'Every Saturday · 8 pm', title: 'Acoustic nights', body: 'Local artists, warm lights and our late-night dessert menu.' },
  { when: 'All week', title: 'Students save 10%', body: 'Show a valid college ID at the counter.' },
];

const AMENITIES = [
  { icon: Wifi, label: 'Fast Wi-Fi' },
  { icon: Plug, label: 'Plug points at every table' },
  { icon: PawPrint, label: 'Pet friendly' },
  { icon: Trees, label: 'Garden seating' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <Photo name="hero" priority sizes="100vw" className="absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cafe-espresso/90 via-cafe-espresso/70 to-cafe-espresso/30" />
        <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-4 py-24 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cafe-caramel">
            Baner, Pune · {siteConfig.hoursLine2}
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-semibold leading-[1.05] text-cafe-crema sm:text-7xl">
            {siteConfig.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cafe-crema/85">
            Specialty coffee roasted in small batches, all-day breakfast and wood-fired pizza. Order from your table, or
            book one for later.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/menu" className="rounded-full bg-cafe-caramel px-7 py-4 font-semibold text-cafe-espresso transition hover:brightness-105">
              See the menu
            </Link>
            <Link href="/book" className="rounded-full border border-cafe-crema/40 px-7 py-4 font-semibold text-cafe-crema transition hover:bg-cafe-crema/10">
              Book a table
            </Link>
          </div>
        </div>
      </section>

      {/* Signature picks */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cafe-caramel">Signature picks</p>
            <h2 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">What everyone orders</h2>
          </div>
          <Link href="/menu" className="font-semibold text-cafe-espresso underline decoration-cafe-caramel decoration-2 underline-offset-4">
            Full menu →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signature.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-cafe-espresso/5">
              <Photo name={item.photo ?? 'hero'} className="aspect-[4/3]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
              <div className="p-5">
                {item.tag && <p className="text-xs font-semibold uppercase tracking-wider text-cafe-caramel">{item.tag}</p>}
                <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold">
                  <DietMark diet={item.diet} /> {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cafe-espresso/70">{item.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-display text-xl font-semibold tabular-nums">{currency(item.price)}</span>
                  <AddToOrder id={item.id} name={item.name} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How ordering works */}
      <section className="bg-cafe-espresso text-cafe-crema">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cafe-caramel">Order from your table</p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl font-semibold sm:text-5xl">Scan, pick, send. That’s it.</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-cafe-roast/60 p-7 ring-1 ring-cafe-crema/10">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-cafe-caramel text-cafe-espresso">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-display text-lg text-cafe-crema/60">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-cafe-crema/75">{s.body}</p>
              </li>
            ))}
          </ol>
          <Link href="/menu?table=7" className="mt-10 inline-flex rounded-full bg-cafe-crema px-7 py-4 font-semibold text-cafe-espresso transition hover:bg-white">
            Try it: order as table 7
          </Link>
        </div>
      </section>

      {/* Offers & events */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cafe-caramel">This week</p>
        <h2 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Offers &amp; events</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {OFFERS.map((o) => (
            <div key={o.title} className="rounded-3xl border border-cafe-espresso/10 bg-white p-7">
              <p className="text-sm font-medium text-cafe-sage">{o.when}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold">{o.title}</h3>
              <p className="mt-2 leading-relaxed text-cafe-espresso/70">{o.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The space */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Photo name="interior" className="col-span-2 aspect-[16/10] rounded-3xl" sizes="(min-width: 1024px) 50vw, 100vw" />
          <Photo name="barista" className="aspect-square rounded-3xl" sizes="(min-width: 1024px) 25vw, 50vw" />
          <Photo name="outdoor" className="aspect-square rounded-3xl" sizes="(min-width: 1024px) 25vw, 50vw" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cafe-caramel">The space</p>
          <h2 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Work-friendly mornings, cosy evenings.</h2>
          <p className="mt-5 text-lg leading-relaxed text-cafe-espresso/75">
            Big windows, long tables for laptops, quiet corners for catching up, and a garden out back. Stay as long as
            you like. Refills are on us after 3 pm.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4">
            {AMENITIES.map((a) => (
              <li key={a.label} className="flex items-center gap-3 text-cafe-espresso/85">
                <a.icon className="h-5 w-5 text-cafe-caramel" aria-hidden /> {a.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="scroll-mt-20 bg-cafe-latte/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cafe-caramel">Visit us</p>
            <h2 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Come say hi.</h2>
            <ul className="mt-8 space-y-4 text-lg">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-cafe-caramel" aria-hidden /> {siteConfig.addressDisplay}
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 text-cafe-caramel" aria-hidden /> {siteConfig.hoursLine1}, {siteConfig.hoursLine2}
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-cafe-caramel" aria-hidden />
                <a href={`tel:${siteConfig.phoneE164}`} className="hover:underline">{siteConfig.phoneDisplay}</a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-3 md:items-start">
            <a href={siteConfig.mapsLink} target="_blank" rel="noopener noreferrer" className="w-full rounded-full bg-cafe-espresso px-7 py-4 text-center font-semibold text-cafe-crema md:w-auto">
              Get directions
            </a>
            <a
              href={whatsappLink(`Hi ${siteConfig.businessName}! I have a question:`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 font-semibold text-white md:w-auto"
            >
              <MessageCircle className="h-5 w-5" aria-hidden /> Message us on WhatsApp
            </a>
            <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="w-full rounded-full border border-cafe-espresso/20 px-7 py-4 text-center font-semibold md:w-auto">
              Follow us on Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
