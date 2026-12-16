import type { MetadataRoute } from 'next';
import { SITE_URL, siteConfig } from '@/config/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // The demo café isn't a real business, so it asks search engines to stay away.
  if (siteConfig.isDemo) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/qr' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
