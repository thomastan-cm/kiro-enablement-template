import { Router } from 'express';
import { quoteFare } from '../pricing/quote';
import type { FlightStore } from '../store/flightStore';
import { isCabin, MAX_PASSENGERS, validateFlightSearch } from '../utils/validation';

export function flightsRouter(flights: FlightStore): Router {
  const router = Router();

  // GET /flights?from=SFO&to=JFK&date=2026-12-18
  // TODO: support multi-leg itineraries with one connection.
  router.get('/', (req, res) => {
    const result = validateFlightSearch(req.query);
    if (!result.ok) {
      res.status(400).json({ error: 'Invalid search', details: result.errors });
      return;
    }
    const items = flights.search(result.value);
    res.json({ items, total: items.length });
  });

  router.get('/:flightNumber', (req, res) => {
    const flight = flights.get(req.params.flightNumber.toUpperCase());
    if (!flight) {
      res.status(404).json({ error: 'Flight not found' });
      return;
    }
    res.json(flight);
  });

  // GET /flights/GW101/quote?cabin=premium&passengers=2&bags=1
  router.get('/:flightNumber/quote', (req, res) => {
    const flight = flights.get(req.params.flightNumber.toUpperCase());
    if (!flight) {
      res.status(404).json({ error: 'Flight not found' });
      return;
    }
    const cabin = req.query.cabin ?? 'economy';
    const passengers = Number(req.query.passengers ?? 1);
    const bags = Number(req.query.bags ?? 0);
    const errors: string[] = [];
    if (!isCabin(cabin)) errors.push('cabin must be economy, premium or business');
    if (!Number.isInteger(passengers) || passengers < 1 || passengers > MAX_PASSENGERS) {
      errors.push(`passengers must be a whole number from 1 to ${MAX_PASSENGERS}`);
    }
    if (!Number.isInteger(bags) || bags < 0) errors.push('bags must be a whole number, 0 or more');
    if (errors.length > 0 || !isCabin(cabin)) {
      res.status(400).json({ error: 'Invalid quote request', details: errors });
      return;
    }
    res.json({ flightNumber: flight.flightNumber, cabin, passengers, bags, fare: quoteFare(flight, cabin, passengers, bags) });
  });

  return router;
}
