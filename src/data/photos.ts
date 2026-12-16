// Photos used on the site. Every photo must be free to use commercially
// (e.g. the Unsplash or Pexels licence) and is credited on /credits.
// While `src` is null the site shows a styled placeholder instead.

export interface Photo {
  src: string | null;
  alt: string;
  credit?: { name: string; url: string; source: 'Unsplash' | 'Pexels' };
}

export const PHOTOS: Record<string, Photo> = {
  hero: { src: null, alt: 'Warm café interior with wooden tables and soft light' },
  interior: { src: null, alt: 'Cosy seating corner in the café' },
  barista: { src: null, alt: 'Barista pouring milk into a cup of coffee' },
  outdoor: { src: null, alt: 'Outdoor seating with plants' },
  latteArt: { src: null, alt: 'Flat white with latte art' },
  coldBrew: { src: null, alt: 'Glass of cold brew coffee over ice' },
  avocadoToast: { src: null, alt: 'Avocado toast on sourdough' },
  croissant: { src: null, alt: 'Freshly baked butter croissant' },
  pizza: { src: null, alt: 'Wood-fired margherita pizza' },
  pasta: { src: null, alt: 'Bowl of penne pasta in tomato sauce' },
  dessert: { src: null, alt: 'Slice of tiramisu' },
};
