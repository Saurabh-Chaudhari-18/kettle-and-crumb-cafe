import Image from 'next/image';
import { Coffee } from 'lucide-react';
import { PHOTOS } from '@/data/photos';
import { cn } from '@/lib/utils';

/** A photo from PHOTOS, or a warm placeholder while the photo isn't set. */
export default function Photo({
  name,
  className,
  sizes = '(min-width: 1024px) 33vw, 100vw',
  priority = false,
}: {
  name: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const p = PHOTOS[name];
  return (
    <div className={cn('relative overflow-hidden bg-cafe-latte', className)}>
      {p?.src ? (
        <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div
          role="img"
          aria-label={p?.alt ?? 'Photo'}
          className="absolute inset-0 grid place-items-center bg-gradient-to-br from-cafe-latte via-[#d9c4a8] to-cafe-caramel/70"
        >
          <Coffee className="h-10 w-10 text-cafe-espresso/40" aria-hidden />
        </div>
      )}
    </div>
  );
}
