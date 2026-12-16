import type { Metadata } from 'next';
import { PHOTOS } from '@/data/photos';

export const metadata: Metadata = { title: 'Credits' };

export default function CreditsPage() {
  const credited = Object.values(PHOTOS).filter((p) => p.src && p.credit);
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-5xl font-semibold">Credits</h1>

      <h2 className="mt-10 font-display text-2xl font-semibold">Photos</h2>
      {credited.length ? (
        <ul className="mt-4 space-y-2 text-cafe-espresso/80">
          {credited.map((p) => (
            <li key={p.src}>
              {p.alt}: photo by{' '}
              <a href={p.credit!.url} target="_blank" rel="noopener noreferrer" className="underline">
                {p.credit!.name}
              </a>{' '}
              on {p.credit!.source}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-cafe-espresso/70">No photos yet.</p>
      )}

      <h2 className="mt-10 font-display text-2xl font-semibold">Code</h2>
      <p className="mt-4 leading-relaxed text-cafe-espresso/80">
        Built on{' '}
        <a href="https://github.com/jonathanrao99/Restaurant-Template" target="_blank" rel="noopener noreferrer" className="underline">
          Restaurant-Template
        </a>{' '}
        (MIT licence), then rebranded as a café and extended with table QR ordering, a WhatsApp order cart and table
        booking. Fonts: Fraunces and Inter (SIL Open Font Licence).
      </p>
    </div>
  );
}
