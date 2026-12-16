import Link from 'next/link';
import { siteConfig } from '@/config/site';

export default function Footer() {
  return (
    <footer className="no-print bg-cafe-espresso text-cafe-crema/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold text-cafe-crema">{siteConfig.businessName}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">{siteConfig.tagline}</p>
        </div>
        <div className="text-sm leading-7">
          <p className="font-semibold text-cafe-crema">Visit</p>
          <p>{siteConfig.addressDisplay}</p>
          <p>
            {siteConfig.hoursLine1}, {siteConfig.hoursLine2}
          </p>
          <a href={`tel:${siteConfig.phoneE164}`} className="hover:text-cafe-crema">
            {siteConfig.phoneDisplay}
          </a>
        </div>
        <div className="text-sm leading-7">
          <p className="font-semibold text-cafe-crema">Explore</p>
          <Link href="/menu" className="block hover:text-cafe-crema">Menu &amp; order</Link>
          <Link href="/book" className="block hover:text-cafe-crema">Book a table</Link>
          <Link href="/qr" className="block hover:text-cafe-crema">Table QR codes (for staff)</Link>
          <Link href="/credits" className="block hover:text-cafe-crema">Photo &amp; template credits</Link>
        </div>
      </div>
      <div className="border-t border-cafe-crema/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            {siteConfig.isDemo ? 'Demo website, not a real café. ' : ''}Designed &amp; built by{' '}
            <a href={siteConfig.builtBy.url} className="font-semibold text-cafe-crema underline underline-offset-2">
              {siteConfig.builtBy.name}
            </a>
            .
          </p>
          <p>Based on an MIT-licensed open-source restaurant template.</p>
        </div>
      </div>
    </footer>
  );
}
