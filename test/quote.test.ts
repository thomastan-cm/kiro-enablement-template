import { describe, expect, it } from 'vitest';
import { quoteFare } from '../src/pricing/quote';

describe('quoteFare', () => {
  it('prices one economy passenger with no bags', () => {
    expect(quoteFare({ baseFareCents: 21900 }, 'economy', 1, 0)).toEqual({
      baseCents: 21900,
      cabinSurchargeCents: 0,
      bagFeesCents: 0,
      bookingFeeCents: 500,
      taxCents: 1643,
      totalCents: 24043,
      currency: 'USD',
    });
  });

  it('adds the cabin surcharge, bag fees and tax for business', () => {
    const quote = quoteFare({ baseFareCents: 21900 }, 'business', 2, 2);
    expect(quote.cabinSurchargeCents).toBe(78840);
    expect(quote.bagFeesCents).toBe(7000);
    expect(quote.totalCents).toBe(139338);
  });

  it('charges the booking fee once per booking, not per passenger', () => {
    expect(quoteFare({ baseFareCents: 10000 }, 'economy', 4, 0).bookingFeeCents).toBe(500);
  });
});
