import { airportCodes } from '../data/airports';
import { CABINS, type Cabin, type NewBookingInput, type Passenger } from '../types';
import type { FlightSearch } from '../store/flightStore';

export type ValidationResult<T> = { ok: true; value: T } | { ok: false; errors: string[] };

export const MAX_PASSENGERS = 9;
export const MAX_BAGS_PER_PASSENGER = 2;

const FLIGHT_NUMBER = /^GW\d{3}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isFlightNumber(value: unknown): value is string {
  return typeof value === 'string' && FLIGHT_NUMBER.test(value);
}

export function isCabin(value: unknown): value is Cabin {
  return typeof value === 'string' && (CABINS as readonly string[]).includes(value);
}

export function validateFlightSearch(query: Record<string, unknown>): ValidationResult<FlightSearch> {
  const errors: string[] = [];
  const search: FlightSearch = {};

  for (const key of ['from', 'to'] as const) {
    const value = query[key];
    if (value === undefined) continue;
    if (typeof value !== 'string' || !airportCodes.has(value.toUpperCase())) {
      errors.push(`${key} must be a known airport code, such as SFO`);
    } else {
      search[key] = value.toUpperCase();
    }
  }

  if (query.date !== undefined) {
    if (typeof query.date !== 'string' || !ISO_DATE.test(query.date)) {
      errors.push('date must be in YYYY-MM-DD format');
    } else {
      search.date = query.date;
    }
  }

  return errors.length > 0 ? { ok: false, errors } : { ok: true, value: search };
}

function validatePassenger(value: unknown, index: number, errors: string[]): Passenger | undefined {
  if (!isObject(value)) {
    errors.push(`passengers[${index}] must be an object`);
    return undefined;
  }
  const { name, email } = value;
  if (typeof name !== 'string' || name.trim() === '') {
    errors.push(`passengers[${index}].name is required`);
  }
  if (typeof email !== 'string' || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    errors.push(`passengers[${index}].email must be a valid email address`);
  }
  return typeof name === 'string' && typeof email === 'string' ? { name: name.trim(), email } : undefined;
}

export function validateBookingRequest(body: unknown): ValidationResult<NewBookingInput> {
  if (!isObject(body)) {
    return { ok: false, errors: ['request body must be a JSON object'] };
  }
  const errors: string[] = [];

  if (!isFlightNumber(body.flightNumber)) {
    errors.push('flightNumber must look like GW101');
  }

  const cabin = body.cabin ?? 'economy';
  if (!isCabin(cabin)) {
    errors.push(`cabin must be one of: ${CABINS.join(', ')}`);
  }

  const passengers: Passenger[] = [];
  if (!Array.isArray(body.passengers) || body.passengers.length === 0) {
    errors.push('passengers must be a non-empty list');
  } else if (body.passengers.length > MAX_PASSENGERS) {
    errors.push(`a booking can have at most ${MAX_PASSENGERS} passengers`);
  } else {
    body.passengers.forEach((value, index) => {
      const passenger = validatePassenger(value, index, errors);
      if (passenger) passengers.push(passenger);
    });
  }

  const bags = body.bags ?? 0;
  if (!Number.isInteger(bags) || (bags as number) < 0) {
    errors.push('bags must be a whole number, 0 or more');
  } else if ((bags as number) > passengers.length * MAX_BAGS_PER_PASSENGER) {
    errors.push(`each passenger can check at most ${MAX_BAGS_PER_PASSENGER} bags`);
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    value: { flightNumber: body.flightNumber as string, cabin: cabin as Cabin, passengers, bags: bags as number },
  };
}
