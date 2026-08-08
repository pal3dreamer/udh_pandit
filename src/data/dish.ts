/**
 * A single dish card. Colors are the ONLY thing the theme varies per dish,
 * expressed as CSS custom properties on the card root (see DishCard.astro).
 * To add a second dish, add one entry here + one route in src/pages.
 */
export interface Dish {
  /** Giant background words, e.g. "MEETHA SAMOSA" */
  giantWord: string;
  /** Display name, e.g. "Meetha Samosa" */
  name: string;
  quantityLabel: string;
  description: string;
  /** Price label, e.g. "₹20" */
  price: string;
  finePrint: string;
  /** Static asset path served from public/assets/ */
  image: string;
  alt: string;
  theme: {
    /** Card background, e.g. marigold #F0A63A */
    bg: string;
    /** Giant word color (darker, richer version of bg) */
    word: string;
    /** Warm cream copy color */
    copy: string;
    /** CTA accent (violet) */
    accent: string;
    /** Near-black ink for text on light stepper surfaces */
    ink: string;
  };
}
