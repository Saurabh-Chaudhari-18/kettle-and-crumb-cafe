import { siteConfig } from '@/config/site';

/** Makes it clear this is a sample site, and points café owners to the builder. */
export default function DemoBanner() {
  if (!siteConfig.isDemo) return null;
  return (
    <div className="no-print relative z-[60] bg-cafe-caramel px-4 py-2 text-center text-xs font-medium text-cafe-espresso sm:text-sm">
      Demo café website, not a real business. Want one like this for your café?{' '}
      <a href={siteConfig.builtBy.url} className="font-semibold underline underline-offset-2">
        Talk to {siteConfig.builtBy.name} →
      </a>
    </div>
  );
}
