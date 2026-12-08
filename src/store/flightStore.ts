import type { Flight } from '../types';

export interface FlightSearch {
  from?: string;
  to?: string;
  /** Local departure date, YYYY-MM-DD. */
  date?: string;
}

export class FlightStore {
  private readonly flights = new Map<string, Flight>();

  constructor(seed: Flight[] = []) {
    for (const flight of seed) {
      this.flights.set(flight.flightNumber, { ...flight });
    }
  }

  /** Flights matching every given filter, earliest departure first. */
  search({ from, to, date }: FlightSearch = {}): Flight[] {
    return [...this.flights.values()]
      .filter((flight) => (from ? flight.origin === from : true))
      .filter((flight) => (to ? flight.destination === to : true))
      .filter((flight) => (date ? flight.departure.slice(0, 10) === date : true))
      .sort((a, b) => Date.parse(a.departure) - Date.parse(b.departure));
  }

  get(flightNumber: string): Flight | undefined {
    return this.flights.get(flightNumber);
  }

  /** Takes `count` seats off the flight. Returns false when the seats can't be reserved. */
  reserveSeats(flightNumber: string, count: number): boolean {
    const flight = this.flights.get(flightNumber);
    if (!flight || flight.seatsAvailable <= 0) {
      return false;
    }
    flight.seatsAvailable -= count;
    return true;
  }

  releaseSeats(flightNumber: string, count: number): void {
    const flight = this.flights.get(flightNumber);
    if (flight) {
      flight.seatsAvailable = Math.min(flight.seatsTotal, flight.seatsAvailable + count);
    }
  }
}
