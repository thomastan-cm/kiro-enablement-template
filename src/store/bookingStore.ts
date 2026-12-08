import type { Booking } from '../types';

// TODO: replace the in-memory store with a real database before production use.
export class BookingStore {
  private readonly bookings = new Map<string, Booking>();

  add(booking: Booking): Booking {
    this.bookings.set(booking.reference, booking);
    return booking;
  }

  get(reference: string): Booking | undefined {
    return this.bookings.get(reference);
  }

  has(reference: string): boolean {
    return this.bookings.has(reference);
  }

  cancel(reference: string): Booking | undefined {
    const booking = this.bookings.get(reference);
    if (!booking) {
      return undefined;
    }
    const cancelled: Booking = { ...booking, status: 'cancelled' };
    this.bookings.set(reference, cancelled);
    return cancelled;
  }
}
