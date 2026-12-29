type Range = readonly [min: number, max: number];

export type PriceRange = {
  breed: string;
  /** Limited AKC registration. */
  pet: Range;
  /** Full AKC registration. Already includes BREEDING_RIGHTS_FEE; never add it again. */
  breeding: Range;
};

/** Added to the pet price for breeding rights with Full AKC registration. */
export const BREEDING_RIGHTS_FEE = 700;

/** Typical ranges confirmed by the owner on Dec 28, 2026. They aren't fixed prices. */
export const PRICE_RANGES = {
  french: { breed: 'French Bulldog', pet: [2800, 3800], breeding: [3500, 4500] },
  fluffyFrench: { breed: 'Fluffy French Bulldog', pet: [3500, 4500], breeding: [4200, 5200] },
  english: { breed: 'English Bulldog', pet: [3800, 4500], breeding: [4500, 5200] },
} as const satisfies Record<string, PriceRange>;

export const PRICE_DISCLAIMER =
  'Prices shown are typical ranges. Individual puppy prices may vary.';

/** Whole dollars, such as $2,800. */
export function formatPrice(amount: number) {
  return `$${amount.toLocaleString('en-US')}`;
}

export function formatPriceRange([min, max]: Range, separator = '–') {
  return `${formatPrice(min)}${separator}${formatPrice(max)}`;
}
