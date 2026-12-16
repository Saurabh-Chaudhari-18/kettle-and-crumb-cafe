// Photos used on the site. Every photo is free to use commercially under the
// Unsplash licence and is credited on /credits.
// If `src` is null the site shows a styled placeholder instead.

export interface Photo {
  src: string | null;
  alt: string;
  credit?: { name: string; url: string; source: 'Unsplash' | 'Pexels' };
}

const unsplash = (name: string, url: string) => ({ name, url, source: 'Unsplash' as const });

export const PHOTOS: Record<string, Photo> = {
  hero: {
    src: '/photos/hero.jpg',
    alt: 'Warm café interior with pendant lights and wooden tables',
    credit: unsplash('Oliver Guhr', 'https://unsplash.com/photos/a-dimly-lit-restaurant-with-tables-and-chairs-EjHiN2KxTO4'),
  },
  interior: {
    src: '/photos/interior.jpg',
    alt: 'Cosy seating corner with cushions and a wooden table',
    credit: unsplash('Marco J Haenssgen', 'https://unsplash.com/photos/a-cozy-outdoor-dining-table-is-set-g9v10ElOGzg'),
  },
  barista: {
    src: '/photos/barista.jpg',
    alt: 'Barista pouring steamed milk into a cup',
    credit: unsplash('Oguz Tombul', 'https://unsplash.com/photos/a-man-pouring-a-cup-of-coffee-in-a-coffee-shop-zKLRgmN_4vg'),
  },
  outdoor: {
    src: '/photos/outdoor.jpg',
    alt: 'Patio seating with potted plants and string lights',
    credit: unsplash('Marina P.', 'https://unsplash.com/photos/black-chairs-and-plants-on-patio-yz97eeOnvVg'),
  },
  latteArt: {
    src: '/photos/latteArt.jpg',
    alt: 'Flat white with latte art on a wooden table',
    credit: unsplash('tabitha turner', 'https://unsplash.com/photos/white-ceramic-cup-with-saucer-on-brown-wooden-table-3n3mPoGko8g'),
  },
  coldBrew: {
    src: '/photos/coldBrew.jpg',
    alt: 'Glass of iced coffee with milk',
    credit: unsplash('Demi DeHerrera', 'https://unsplash.com/photos/glass-cup-filled-with-ice-latte-on-tabletop-L-sm1B4L1Ns'),
  },
  avocadoToast: {
    src: '/photos/avocadoToast.jpg',
    alt: 'Avocado toast with a poached egg on sourdough',
    credit: unsplash('Imad 786', 'https://unsplash.com/photos/a-sandwich-with-an-egg-and-asparagus-on-it-w1NiWDrp68M'),
  },
  croissant: {
    src: '/photos/croissant.jpg',
    alt: 'Freshly baked butter croissants',
    credit: unsplash('Conor Brown', 'https://unsplash.com/photos/a-bunch-of-croissants-that-are-on-a-table-sqkXyyj4WdE'),
  },
  pizza: {
    src: '/photos/pizza.jpg',
    alt: 'Wood-fired pizza with cherry tomatoes',
    credit: unsplash('Ivan Torres', 'https://unsplash.com/photos/cheese-pizza-with-tomatoes-and-rosemary-MQUqbmszGGM'),
  },
  pasta: {
    src: '/photos/pasta.jpg',
    alt: 'Penne in tomato sauce',
    credit: unsplash('Orkun Orcan', 'https://unsplash.com/photos/a-white-plate-topped-with-pasta-covered-in-sauce-w0GyGNyGo6Y'),
  },
  dessert: {
    src: '/photos/dessert.jpg',
    alt: 'Tiramisu served in glasses',
    credit: unsplash('Anna Jakutajc-Wojtalik', 'https://unsplash.com/photos/a-wooden-table-topped-with-desserts-on-top-of-plates-wb1qOsAjFPM'),
  },
};
