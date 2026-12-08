import type { Cabin } from '../types';

// Fare rules owned by the pricing team. Changes need a pricing review.
// TODO: load the fare table from the pricing config service instead of hard-coding it.

/** Multiplier applied to the economy base fare for each cabin. */
export const CABIN_MULTIPLIER: Record<Cabin, number> = {
  economy: 1,
  premium: 1.6,
  business: 2.8,
};

/** Fee per checked bag, in cents. */
export const BAG_FEE_CENTS = 3500;

/** Flat fee per booking, in cents. */
export const BOOKING_FEE_CENTS = 500;

/** Demo tax rate, applied to the base fare plus the cabin surcharge. */
export const TAX_RATE = 0.075;
