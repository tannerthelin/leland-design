/**
 * Leland 2026 rebrand — design tokens.
 *
 * Single source of truth for the Foundations pages. Values are the
 * official, user-confirmed Leland 2026 palette and type system.
 *
 * Note: green (#15b078) from the legacy product palette is retired in 2.0.
 * The rebrand is a warm, editorial palette built around yellow + blue.
 */

export interface ColorToken {
  name: string;
  /** CSS custom-property-friendly key, e.g. "yellow". */
  key: string;
  hex: string;
  use: string;
  /** Which logo lockup reads best on this color. */
  logoOn?: 'black' | 'white';
}

/** Primary brand colors — each pairs with the Leland L mark. */
export const primaryColors: ColorToken[] = [
  { name: 'Yellow', key: 'yellow', hex: '#FFD96F', use: 'Primary brand spot — warm gold. Covers and key CTAs.', logoOn: 'black' },
  { name: 'Blue', key: 'blue', hex: '#80ACED', use: 'Bright sky blue — hopeful, open. Hero color fields.', logoOn: 'black' },
  { name: 'Cream', key: 'cream', hex: '#F3F1E6', use: 'Warm off-white — primary surface, soft background.', logoOn: 'black' },
  { name: 'Tan', key: 'tan', hex: '#EBD4B5', use: 'Warm tan / sand — secondary surface.', logoOn: 'black' },
  { name: 'Slate', key: 'slate', hex: '#869AA6', use: 'Cool slate blue-gray — neutral accent.', logoOn: 'white' },
  { name: 'White', key: 'white', hex: '#FFFFFF', use: 'Clean white background.', logoOn: 'black' },
];

/** Secondary accents — used sparingly, always alongside a pairing. */
export const secondaryColors: ColorToken[] = [
  { name: 'Rust', key: 'rust', hex: '#B85A2B', use: 'Burnt orange / rust — pairs with yellow & blue.' },
  { name: 'Forest', key: 'forest', hex: '#1F5340', use: 'Deep forest green — pairs with cream & tan.' },
  { name: 'Lavender', key: 'lavender', hex: '#9685A8', use: 'Muted lavender — pairs with slate & white.' },
];

/** Ink / type colors. */
export const inkColors: ColorToken[] = [
  { name: 'Dark gray', key: 'dark-gray', hex: '#222222', use: 'Headings and primary copy.' },
  { name: 'Light gray', key: 'light-gray', hex: '#4C4C4C', use: 'Secondary copy and captions.' },
  { name: 'Extra-light gray', key: 'extra-light-gray', hex: '#767676', use: 'Tertiary text and placeholders.' },
  { name: 'Gray hover', key: 'gray-hover', hex: 'rgba(34, 34, 34, 0.05)', use: 'Hover and pressed states.' },
];

/**
 * Confirmed accent pairings, taken from the official palette stripes.
 * Two surfaces + the accent that sits between them.
 */
export interface ColorPairing {
  surfaces: [string, string];
  accent: string;
  accentHex: string;
}

export const colorPairings: ColorPairing[] = [
  { surfaces: ['Yellow', 'Blue'], accent: 'Rust', accentHex: '#B85A2B' },
  { surfaces: ['Cream', 'Tan'], accent: 'Forest', accentHex: '#1F5340' },
  { surfaces: ['Slate', 'White'], accent: 'Lavender', accentHex: '#9685A8' },
];

/**
 * Relative usage of each color across the brand — the basis for the balance
 * strip. White dominates, yellow and blue are splashes, everything else is
 * used sparingly. Weights are proportions (they sum to 100).
 */
export interface UsageWeight {
  name: string;
  key: string;
  hex: string;
  weight: number;
}

export const colorUsage: UsageWeight[] = [
  { name: 'White', key: 'white', hex: '#FFFFFF', weight: 60 },
  { name: 'Yellow', key: 'yellow', hex: '#FFD96F', weight: 12 },
  { name: 'Blue', key: 'blue', hex: '#80ACED', weight: 12 },
  { name: 'Cream', key: 'cream', hex: '#F3F1E6', weight: 7 },
  { name: 'Tan', key: 'tan', hex: '#EBD4B5', weight: 4 },
  { name: 'Slate', key: 'slate', hex: '#869AA6', weight: 3 },
  { name: 'Rust', key: 'rust', hex: '#B85A2B', weight: 1 },
  { name: 'Forest', key: 'forest', hex: '#1F5340', weight: 0.7 },
  { name: 'Lavender', key: 'lavender', hex: '#9685A8', weight: 0.3 },
];

/** Type scale. */
export interface TypeToken {
  name: string;
  size: string;
  lineHeight: number;
  weight: number;
  font: 'heading' | 'body';
  use?: string;
}

export const typeScale: TypeToken[] = [
  { name: 'Display L', size: '4rem', lineHeight: 1.15, weight: 500, font: 'heading', use: 'Page H1 / section opener' },
  { name: 'Display', size: '3.5rem', lineHeight: 1.2, weight: 400, font: 'heading', use: 'Hero' },
  { name: 'H1', size: '2.75rem', lineHeight: 1.2, weight: 400, font: 'heading' },
  { name: 'H2', size: '1.75rem', lineHeight: 1.2, weight: 400, font: 'heading' },
  { name: 'H3', size: '1.25rem', lineHeight: 1.2, weight: 400, font: 'heading' },
  { name: 'Lead', size: '1.25rem', lineHeight: 1.6, weight: 400, font: 'body', use: 'Lead paragraph' },
  { name: 'Page description', size: '1.125rem', lineHeight: 1.6, weight: 400, font: 'body' },
  { name: 'Body', size: '1rem', lineHeight: 1.6, weight: 400, font: 'body' },
  { name: 'Small', size: '0.9375rem', lineHeight: 1.5, weight: 400, font: 'body' },
];

export interface FontToken {
  name: string;
  family: string;
  role: string;
  weights: { value: number; label: string }[];
  note?: string;
}

export const fonts: FontToken[] = [
  {
    name: 'SeasonMix',
    family: "'SeasonMix', Georgia, serif",
    role: 'Headings — editorial serif',
    weights: [{ value: 500, label: 'Medium' }],
    note: 'Currently the TRIAL cut. A production license is required before launch.',
  },
  {
    name: 'Macan',
    family: "'Macan', -apple-system, BlinkMacSystemFont, sans-serif",
    role: 'Body & UI — grotesque sans',
    weights: [
      { value: 300, label: 'Book' },
      { value: 400, label: 'Regular' },
      { value: 500, label: 'Medium' },
      { value: 600, label: 'Semibold' },
    ],
    note: 'Currently the TRIAL cut. A production license is required before launch.',
  },
];

/** Spacing scale (px). */
export const spacingScale: { step: number; value: number }[] = [
  { step: 1, value: 4 },
  { step: 2, value: 8 },
  { step: 3, value: 12 },
  { step: 4, value: 16 },
  { step: 5, value: 20 },
  { step: 6, value: 24 },
  { step: 8, value: 32 },
  { step: 10, value: 40 },
  { step: 12, value: 48 },
  { step: 16, value: 64 },
];

/** Corner radius. */
export const radiusScale: { name: string; value: number; use: string }[] = [
  { name: 'Small', value: 6, use: 'Inputs, tags, small controls.' },
  { name: 'Medium', value: 8, use: 'Buttons, thumbnails, nested cards.' },
  { name: 'Large', value: 12, use: 'Cards, panels, modals.' },
];

/** Elevation / shadows. */
export const shadowScale: { name: string; value: string; use: string }[] = [
  { name: 'Card', value: '0 2px 8px rgba(0, 0, 0, 0.06)', use: 'Resting cards and raised surfaces.' },
  { name: 'Card large', value: '0 2px 12px rgba(0, 0, 0, 0.06)', use: 'Hover and larger floating panels.' },
];
