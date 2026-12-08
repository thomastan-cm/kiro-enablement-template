import { Router } from 'express';
import { quoteFare } from '../pricing/quote';
import type { BookingStore } from '../store/bookingStore';
import type { FlightStore } from '../store/flightStore';
import type { Booking } from '../types';
import { generateBookingRef, isValidBookingRef } from '../utils/bookingRef';
import { validateBookingRequest } from '../utils/validation';

export function bookingsRouter(flights: FlightStore, bookings: BookingStore): Router {
  const router = Router();

  // POST /bookings
  // TODO: hold seats for 10 minutes while the passenger pays, instead of booking straight away.
  router.post('/', (req, res) => {
    const result = validateBookingRequest(req.body);
    if (!result.ok) {
      res.status(400).json({ error: 'Invalid booking', details: result.errors });
      return;
    }
    const input = result.value;
    const flight = flights.get(input.flightNumber);
    if (!flight) {
      res.status(404).json({ error: 'Flight not found' });
      return;
    }
    if (!flights.reserveSeats(flight.flightNumber, input.passengers.length)) {
      res.status(409).json({ error: 'Not enough seats on this flight' });
      return;
    }

    let reference = generateBookingRef();
    while (bookings.has(reference)) reference = generateBookingRef();

    const booking: Booking = {
      ...input,
      reference,
      status: 'confirmed',
      fare: quoteFare(flight, input.cabin, input.passengers.length, input.bags),
      createdAt: new Date().toISOString(),
    };
    // TODO: send a confirmation email to each passenger.
    res.status(201).json(bookings.add(booking));
  });

  router.get('/:reference', (req, res) => {
    const reference = req.params.reference.toUpperCase();
    if (!isValidBookingRef(reference)) {
      res.status(400).json({ error: 'Booking reference must be 6 letters or digits' });
      return;
    }
    const booking = bookings.get(reference);
    if (!booking) {
      res.status(404).json({ error: 'Booking not found' });
      return;
    }
    res.json(booking);
  });

  router.delete('/:reference', (req, res) => {
    const reference = req.params.reference.toUpperCase();
    const existing = bookings.get(reference);
    if (!existing) {
      res.status(404).send('Not found');
      return;
    }
    if (existing.status === 'cancelled') {
      res.status(409).json({ error: 'Booking is already cancelled' });
      return;
    }
    const cancelled = bookings.cancel(reference)!;
    flights.releaseSeats(cancelled.flightNumber, cancelled.passengers.length);
    res.json(cancelled);
  });

  return router;
}
