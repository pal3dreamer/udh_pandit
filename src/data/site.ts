/**
 * Site facts — confirmed real content for PJ Canteen.
 * Nothing on the page is invented: any item without a confirmed value
 * is rendered as an explicit placeholder.
 */

export const SITE = {
  name: 'PJ Canteen',
  fullName: 'Pandit Ji Ki Canteen',
  /** Confirmed: established 1954 */
  foundedYear: 1954,
  location: 'Near Gwyer Hall & Delhi School of Economics, DU North Campus',
  tagline:
    'Iconic, budget-friendly student hub since 1954 — hot tea, aloo toast, and the world-famous sweet khoa-filled samosas.',
  hours: 'Open daily, morning until late evening',
};

/** Years of operation, computed from the confirmed founding year. */
export const YEARS_RUNNING = new Date().getFullYear() - SITE.foundedYear;

export interface TimelineItem {
  /** Year/decade label, e.g. '1954' or '1960s' */
  label: string;
  /** Short one-line milestone (confirmed narrative). */
  text: string;
}

/**
 * Real history, as confirmed by the brand:
 * 1954, 1960s–1990s, 2000s–2010s, Present Day.
 */
export const timelineMilestones: TimelineItem[] = [
  {
    label: '1954',
    text: 'Established near Gwyer Hall — an affordable food shelter for students and researchers.',
  },
  {
    label: '1960s',
    text: 'Gains legendary status among generations of DU alumni and hostellers.',
  },
  {
    label: '1970s',
    text: 'The informal adda for political debates and academic discussions.',
  },
  {
    label: '1990s',
    text: 'Cheap sustenance between classes for decades of regulars.',
  },
  {
    label: '2000s',
    text: 'Menu expands: grilled sandwiches, noodles, egg items — the sweet samosa and cutting chai stay the draw.',
  },
  {
    label: '2010s',
    text: 'New waves of students keep the vintage open-air canteen running.',
  },
  {
    label: 'Now',
    text: 'Still running on nostalgia — ultra-affordable meals, morning till late evening.',
  },
];

/** Confirmed menu items. Prices are real only where stated; unconfirmed prices render as a placeholder. */
export interface MenuItem {
  name: string;
  /** Real price label when confirmed, otherwise undefined. */
  price?: string;
  note?: string;
}

export const realMenu: MenuItem[] = [
  { name: 'Meetha Samosa', price: '₹20', note: 'the iconic one' },
  { name: 'Aloo Parantha', note: 'price soon' },
  { name: 'Cutting Chai', note: 'price soon' },
  { name: 'Hot Tea', note: 'price soon' },
  { name: 'Aloo Toast', note: 'price soon' },
  { name: 'Grilled Sandwich', note: 'price soon' },
  { name: 'Noodles', note: 'price soon' },
  { name: 'Egg Items', note: 'price soon' },
];
