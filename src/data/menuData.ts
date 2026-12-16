// Demo café menu. Replace with a real café's items and prices.
// diet: 'veg' (green mark), 'egg' (yellow mark), 'nonveg' (red mark), as on Indian menus.

export type Diet = 'veg' | 'egg' | 'nonveg';

export const CATEGORIES = [
  'Hot coffee',
  'Cold coffee',
  'Tea & more',
  'All-day breakfast',
  'Sandwiches & bowls',
  'Pizza & pasta',
  'Desserts',
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  diet: Diet;
  /** Key into PHOTOS (src/data/photos.ts). */
  photo?: string;
  /** Shown on the home page as a signature pick. */
  signature?: boolean;
  tag?: string;
}

export const menuItems: MenuItem[] = [
  // Hot coffee
  { id: 'espresso', name: 'Espresso', description: 'A double shot of our house blend: chocolatey, nutty, low acidity.', price: 140, category: 'Hot coffee', diet: 'veg' },
  { id: 'cappuccino', name: 'Cappuccino', description: 'Espresso with silky steamed milk and a thick layer of foam.', price: 190, category: 'Hot coffee', diet: 'veg' },
  { id: 'flat-white', name: 'Flat White', description: 'Two ristretto shots, velvety micro-foam, served in a small cup.', price: 220, category: 'Hot coffee', diet: 'veg', photo: 'latteArt', signature: true, tag: 'Most loved' },
  { id: 'cafe-latte', name: 'Café Latte', description: 'Mellow and milky, with latte art. Oat or almond milk +₹40.', price: 210, category: 'Hot coffee', diet: 'veg' },
  { id: 'mocha', name: 'Mocha', description: 'Espresso, dark chocolate and steamed milk.', price: 240, category: 'Hot coffee', diet: 'veg' },
  { id: 'pour-over', name: 'Single-origin Pour-over', description: 'Hand-brewed Chikmagalur beans, rotated every month.', price: 260, category: 'Hot coffee', diet: 'veg' },

  // Cold coffee
  { id: 'cold-brew', name: 'Cold Brew', description: 'Steeped for 18 hours, poured over ice with a splash of milk. Smooth and naturally sweet.', price: 230, category: 'Cold coffee', diet: 'veg', photo: 'coldBrew', signature: true, tag: 'Summer favourite' },
  { id: 'iced-latte', name: 'Iced Latte', description: 'Espresso over ice with cold milk. Add vanilla or hazelnut +₹30.', price: 230, category: 'Cold coffee', diet: 'veg' },
  { id: 'classic-frappe', name: 'Classic Frappé', description: 'Blended coffee, milk and ice, topped with cream.', price: 260, category: 'Cold coffee', diet: 'veg' },
  { id: 'affogato', name: 'Affogato', description: 'A scoop of vanilla gelato drowned in hot espresso.', price: 250, category: 'Cold coffee', diet: 'veg' },

  // Tea & more
  { id: 'masala-chai', name: 'Masala Chai', description: 'Assam tea brewed with ginger, cardamom and fresh milk.', price: 120, category: 'Tea & more', diet: 'veg' },
  { id: 'matcha-latte', name: 'Matcha Latte', description: 'Ceremonial-grade matcha whisked with steamed milk.', price: 260, category: 'Tea & more', diet: 'veg' },
  { id: 'hot-chocolate', name: 'Hot Chocolate', description: 'Thick Belgian chocolate with marshmallows.', price: 220, category: 'Tea & more', diet: 'veg' },
  { id: 'iced-tea', name: 'Lemon Iced Tea', description: 'Black tea, fresh lemon and mint, lightly sweetened.', price: 170, category: 'Tea & more', diet: 'veg' },

  // All-day breakfast
  { id: 'avocado-toast', name: 'Avocado & Egg Toast', description: 'Sourdough, smashed avocado, a poached egg and chilli flakes.', price: 340, category: 'All-day breakfast', diet: 'egg', photo: 'avocadoToast', signature: true },
  { id: 'shakshuka', name: 'Shakshuka', description: 'Eggs poached in spiced tomato and pepper sauce, with toasted bread.', price: 340, category: 'All-day breakfast', diet: 'egg' },
  { id: 'eggs-benedict', name: 'Eggs Benedict', description: 'Poached eggs, hollandaise and sautéed spinach on an English muffin.', price: 360, category: 'All-day breakfast', diet: 'egg' },
  { id: 'pancakes', name: 'Buttermilk Pancakes', description: 'A fluffy stack with maple syrup, berries and whipped butter.', price: 290, category: 'All-day breakfast', diet: 'egg' },
  { id: 'croissant', name: 'Butter Croissant', description: 'Baked in-house every morning. Flaky, buttery, warm.', price: 160, category: 'All-day breakfast', diet: 'veg', photo: 'croissant' },

  // Sandwiches & bowls
  { id: 'paneer-sandwich', name: 'Paneer Tikka Sandwich', description: 'Tandoori paneer, mint mayo and pickled onions on ciabatta.', price: 290, category: 'Sandwiches & bowls', diet: 'veg' },
  { id: 'pesto-chicken', name: 'Chicken Pesto Sandwich', description: 'Grilled chicken, basil pesto, mozzarella and rocket on focaccia.', price: 330, category: 'Sandwiches & bowls', diet: 'nonveg' },
  { id: 'buddha-bowl', name: 'Buddha Bowl', description: 'Quinoa, roasted veggies, chickpeas, greens and tahini dressing.', price: 340, category: 'Sandwiches & bowls', diet: 'veg' },
  { id: 'chicken-bowl', name: 'Grilled Chicken Bowl', description: 'Herbed chicken, brown rice, charred corn, salsa and greens.', price: 380, category: 'Sandwiches & bowls', diet: 'nonveg' },

  // Pizza & pasta
  { id: 'margherita', name: 'Margherita Pizza', description: 'Wood-fired, San Marzano tomato, fresh mozzarella and basil.', price: 380, category: 'Pizza & pasta', diet: 'veg', photo: 'pizza', signature: true },
  { id: 'farmhouse', name: 'Farmhouse Pizza', description: 'Peppers, mushrooms, olives, onions and sweet corn.', price: 420, category: 'Pizza & pasta', diet: 'veg' },
  { id: 'arrabbiata', name: 'Penne Arrabbiata', description: 'Spicy tomato and garlic sauce with parmesan.', price: 340, category: 'Pizza & pasta', diet: 'veg', photo: 'pasta' },
  { id: 'alfredo', name: 'Chicken Alfredo', description: 'Fettuccine in a creamy parmesan sauce with grilled chicken.', price: 410, category: 'Pizza & pasta', diet: 'nonveg' },

  // Desserts
  { id: 'tiramisu', name: 'Tiramisu', description: 'Espresso-soaked sponge, mascarpone cream and cocoa.', price: 280, category: 'Desserts', diet: 'egg', photo: 'dessert' },
  { id: 'cheesecake', name: 'Basque Cheesecake', description: 'Burnt top, creamy centre. One slice is never enough.', price: 300, category: 'Desserts', diet: 'egg' },
  { id: 'brownie', name: 'Brownie & Ice Cream', description: 'Warm fudgy brownie with a scoop of vanilla.', price: 240, category: 'Desserts', diet: 'egg' },
];

export const menuById = new Map(menuItems.map((m) => [m.id, m]));
