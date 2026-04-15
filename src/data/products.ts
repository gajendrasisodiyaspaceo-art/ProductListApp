import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Wireless Headphones',
    price: 79.99,
    tags: ['electronics', 'audio', 'bluetooth'],
    image: require('../assets/images/headphones.jpg'),
  },
  {
    id: '2',
    title: 'Running Shoes',
    price: 120.00,
    tags: ['footwear', 'sports', 'fitness'],
    image: require('../assets/images/running_shoes.jpg'),
  },
  {
    id: '3',
    title: 'Coffee Maker',
    price: 49.99,
    tags: ['kitchen', 'appliances', 'coffee'],
    image: require('../assets/images/coffee_maker.jpg'),
  },
  {
    id: '4',
    title: 'Yoga Mat',
    price: 35.00,
    tags: ['fitness', 'yoga', 'sports'],
    image: require('../assets/images/yoga_mat.jpg'),
  },
  {
    id: '5',
    title: 'Backpack',
    price: 65.00,
    tags: ['travel', 'outdoors', 'bag'],
    image: require('../assets/images/backpack.jpg'),
  },
  {
    id: '6',
    title: 'Smartwatch',
    price: 199.99,
    tags: ['electronics', 'wearable', 'fitness'],
    image: require('../assets/images/smartwatch.jpg'),
  },
  {
    id: '7',
    title: 'Desk Lamp',
    price: 29.99,
    tags: ['home', 'lighting', 'office'],
    image: require('../assets/images/desk_lamp.jpg'),
  },
  {
    id: '8',
    title: 'Protein Powder',
    price: 44.99,
    tags: ['nutrition', 'fitness', 'supplements'],
    image: require('../assets/images/protein_powder.jpg'),
  },
  {
    id: '9',
    title: 'Sunglasses',
    price: 89.00,
    tags: ['fashion', 'accessories', 'outdoor'],
    image: require('../assets/images/sunglasses.jpg'),
  },
  {
    id: '10',
    title: 'Portable Charger',
    price: 39.99,
    tags: ['electronics', 'travel', 'accessories'],
    image: require('../assets/images/portable_charger.jpg'),
  },
  {
    id: '11',
    title: 'Notebook Set',
    price: 18.50,
    tags: ['stationery', 'office', 'writing'],
    image: require('../assets/images/notebook.jpg'),
  },
  {
    id: '12',
    title: 'Water Bottle',
    price: 22.00,
    tags: ['fitness', 'hydration', 'outdoor'],
    image: require('../assets/images/water_bottle.jpg'),
  },
  {
    id: '13',
    title: 'Bluetooth Speaker',
    price: 55.00,
    tags: ['electronics', 'audio', 'portable'],
    image: require('../assets/images/bluetooth_speaker.jpg'),
  },
  {
    id: '14',
    title: 'Mechanical Keyboard',
    price: 149.99,
    tags: ['electronics', 'office', 'gaming'],
    image: require('../assets/images/keyboard.jpg'),
  },
  {
    id: '15',
    title: 'Cooking Pan Set',
    price: 95.00,
    tags: ['kitchen', 'cookware', 'cooking'],
    image: require('../assets/images/cooking_pan.jpg'),
  },
  
];

// ─── Infinite Scroll: Generate 100 products from existing 15 ───
//
// export const generateProducts = (count: number): Product[] => {
//   return Array.from({ length: count }, (_, i) => {
//     const base = INITIAL_PRODUCTS[i % INITIAL_PRODUCTS.length];
//     return {
//       ...base,
//       id: String(i + 1),
//       title: i < INITIAL_PRODUCTS.length
//         ? base.title
//         : `${base.title} #${Math.floor(i / INITIAL_PRODUCTS.length) + 1}`,
//       price: +(base.price * (0.8 + Math.random() * 0.4)).toFixed(2),
//     };
//   });
// };
//
// export const ALL_PRODUCTS = generateProducts(100);
