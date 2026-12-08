export type Cabin = 'economy' | 'premium' | 'business';

export const CABINS: readonly Cabin[] = ['economy', 'premium', 'business'];

export interface Airport {
  code: string;
  name: string;
  city: string;
  timeZone: string;
}

export interface Flight {
  flightNumber: string;
  origin: string;
  destination: string;
  /** Local departure time with UTC offset, e.g. 2026-12-18T08:00:00-08:00 */
  departure: string;
  /** Local arrival time with UTC offset. */
  arrival: string;
  aircraft: string;
  seatsTotal: number;
  seatsAvailable: number;
  /** Economy base fare for one passenger, in US cents. */
  baseFareCents: number;
}

export interface Passenger {
  name: string;
  email: string;
}

/** Every amount is in US cents. */
export interface FareQuote {
  baseCents: number;
  cabinSurchargeCents: number;
  bagFeesCents: number;
  bookingFeeCents: number;
  taxCents: number;
  totalCents: number;
  currency: 'USD';
}

export interface NewBookingInput {
  flightNumber: string;
  cabin: Cabin;
  passengers: Passenger[];
  bags: number;
}

export interface Booking extends NewBookingInput {
  reference: string;
  status: 'confirmed' | 'cancelled';
  fare: FareQuote;
  createdAt: string;
}
