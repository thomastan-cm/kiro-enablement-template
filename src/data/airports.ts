import type { Airport } from '../types';

export const airports: Airport[] = [
  { code: 'SFO', name: 'San Francisco International', city: 'San Francisco', timeZone: 'America/Los_Angeles' },
  { code: 'LAX', name: 'Los Angeles International', city: 'Los Angeles', timeZone: 'America/Los_Angeles' },
  { code: 'SEA', name: 'Seattle-Tacoma International', city: 'Seattle', timeZone: 'America/Los_Angeles' },
  { code: 'ORD', name: "Chicago O'Hare International", city: 'Chicago', timeZone: 'America/Chicago' },
  { code: 'JFK', name: 'John F. Kennedy International', city: 'New York', timeZone: 'America/New_York' },
  { code: 'BOS', name: 'Boston Logan International', city: 'Boston', timeZone: 'America/New_York' },
];

export const airportCodes = new Set(airports.map((airport) => airport.code));
