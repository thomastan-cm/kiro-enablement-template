import type { Cabin, FareQuote, Flight } from '../types';
import { BAG_FEE_CENTS, BOOKING_FEE_CENTS, CABIN_MULTIPLIER, TAX_RATE } from './fareTable';

/** Prices a booking. Every amount is in integer US cents. */
export function quoteFare(
  flight: Pick<Flight, 'baseFareCents'>,
  cabin: Cabin,
  passengerCount: number,
  bags: number,
): FareQuote {
  const baseCents = flight.baseFareCents * passengerCount;
  const cabinSurchargeCents = Math.round(baseCents * (CABIN_MULTIPLIER[cabin] - 1));
  const bagFeesCents = bags * BAG_FEE_CENTS;
  const bookingFeeCents = BOOKING_FEE_CENTS;
  const taxCents = Math.round((baseCents + cabinSurchargeCents) * TAX_RATE);
  const totalCents = baseCents + cabinSurchargeCents + bagFeesCents + bookingFeeCents + taxCents;

  return { baseCents, cabinSurchargeCents, bagFeesCents, bookingFeeCents, taxCents, totalCents, currency: 'USD' };
}
