import express from 'express';
import { airports } from './data/airports';
import { seedFlights } from './data/flights';
import { bookingsRouter } from './routes/bookings';
import { flightsRouter } from './routes/flights';
import { BookingStore } from './store/bookingStore';
import { FlightStore } from './store/flightStore';

export interface Stores {
  flights: FlightStore;
  bookings: BookingStore;
}

export function createStores(): Stores {
  return { flights: new FlightStore(seedFlights), bookings: new BookingStore() };
}

export function createApp(stores: Stores = createStores()) {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });
  app.get('/airports', (_req, res) => {
    res.json({ items: airports, total: airports.length });
  });
  app.use('/flights', flightsRouter(stores.flights));
  app.use('/bookings', bookingsRouter(stores.flights, stores.bookings));

  return app;
}
