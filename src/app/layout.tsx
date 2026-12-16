import './globals.css';
import type { Metadata, Viewport } from 'next';
import { inter, fraunces } from './fonts';
import LayoutClientWrapper from '@/components/LayoutClientWrapper';
import DemoBanner from '@/components/DemoBanner';
import Footer from '@/components/Footer';
import { SITE_URL, siteConfig } from '@/config/site';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: siteConfig.themeColor,
};

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.businessName} · Café in Pune`,
    template: `%s · ${siteConfig.businessName}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  openGraph: {
    title: `${siteConfig.businessName} · Café in Pune`,
    description: siteConfig.description,
    url: SITE_URL,
    siteName: siteConfig.businessName,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
  // The demo café isn't a real business, so it stays out of search results.
  robots: siteConfig.isDemo ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-cafe-crema font-sans text-cafe-espresso antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-cafe-espresso focus:px-4 focus:py-2 focus:text-cafe-crema"
        >
          Skip to main content
        </a>
        <DemoBanner />
        <LayoutClientWrapper>
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
        </LayoutClientWrapper>
        <Footer />
      </body>
    </html>
  );
}
