import { describe, expect, it } from 'vitest';

import { faqData } from '@/app/(site)/(chrome)/faq/faq-data';
import { BREEDING_RIGHTS_FEE, PRICE_RANGES } from './prices';

describe('price ranges', () => {
  it.each(Object.values(PRICE_RANGES))(
    '$breed: breeding range already includes the breeding rights fee',
    ({ pet, breeding }) => {
      expect(breeding).toEqual(pet.map((price) => price + BREEDING_RIGHTS_FEE));
    },
  );

  it('uses the same ranges in the FAQ', () => {
    const item = faqData
      .flatMap((category) => category.items)
      .find(({ question }) => question === 'What is the price range for your puppies?');

    expect(item?.answer).toContain('$2,800 to $3,800');
    expect(item?.answer).toContain('$3,500 to $4,500');
    expect(item?.answer).toContain('$3,800 to $4,500');
    expect(item?.answer).toContain('add $700');
    expect(item?.answer).toContain('individual puppy prices may vary');
    expect(item?.link?.href).toBe('/puppies#prices');
  });
});
