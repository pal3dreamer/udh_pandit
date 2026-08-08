import type { Dish } from '../data/dish';

export const meethaSamosa: Dish = {
  giantWord: 'MEETHA SAMOSA',
  name: 'Meetha Samosa',
  quantityLabel: '3 pieces · the iconic one',
  description:
    "Sweet, syrup-soaked, and the reason the 12 o'clock rush actually exists. Deep-fried till it crackles, dunked while it's still hot, dusted with pista. Non-negotiable canteen legend.",
  price: '₹20',
  finePrint: 'Limited batch daily. Comes with zero regrets.',
  image: '/assets/meetha-samosa.png',
  alt: 'Three meetha samosa, syrup-soaked and dusted with pista',
  theme: {
    bg: '#F0A63A', // marigold
    word: '#B5541E', // burnt amber
    copy: '#FFF6E9', // warm cream
    accent: '#7A2FD1', // violet
    ink: '#211A14', // near-black
  },
};

export const alooParantha: Dish = {
  giantWord: 'ALOO PARANTHA',
  name: 'Aloo Parantha',
  quantityLabel: '1 piece · served with butter',
  description:
    'Hot off the tawa, stuffed with spiced potatoes and brushed with butter. Flaky outside, soft inside, and gone before you reach the benches. The canteen’s second non-negotiable.',
  price: '₹25',
  finePrint: 'Made to order. Comes with achar on the side.',
  image: '/assets/aloo-parantha.png',
  alt: 'A golden aloo parantha, buttered and served hot',
  theme: {
    bg: '#7FB069', // leaf green
    word: '#3E5C2E', // deep pine
    copy: '#FFF6E9', // warm cream
    accent: '#7A2FD1', // violet
    ink: '#211A14', // near-black
  },
};

/** Order of the hero carousel slides. */
export const dishes: Dish[] = [meethaSamosa, alooParantha];
