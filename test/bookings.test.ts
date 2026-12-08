import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp, createStores, type Stores } from '../src/app';

let stores: Stores;
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  stores = createStores();
  app = createApp(stores);
});

const ada = { name: 'Ada Lovelace', email: 'ada@example.com' };
const grace = { name: 'Grace Hopper', email: 'grace@example.com' };

describe('POST /bookings', () => {
  it('books seats and returns a booking reference and fare', async () => {
    const res = await request(app)
      .post('/bookings')
      .send({ flightNumber: 'GW420', cabin: 'economy', passengers: [ada, grace], bags: 1 });

    expect(res.status).toBe(201);
    expect(res.body.reference).toMatch(/^[A-HJ-NP-Z2-9]{6}$/);
    expect(res.body.status).toBe('confirmed');
    expect(res.body.fare.totalCents).toBe(25285);
    expect(stores.flights.get('GW420')?.seatsAvailable).toBe(49);
  });

  it('refuses a sold-out flight', async () => {
    const res = await request(app).post('/bookings').send({ flightNumber: 'GW311', passengers: [ada] });
    expect(res.status).toBe(409);
    expect(res.body).toEqual({ error: 'Not enough seats on this flight' });
  });

  it('lists every validation problem at once', async () => {
    const res = await request(app).post('/bookings').send({ flightNumber: 'XX1', cabin: 'first', passengers: [] });
    expect(res.status).toBe(400);
    expect(res.body.details).toHaveLength(3);
  });

  it('returns 404 for a flight that does not exist', async () => {
    const res = await request(app).post('/bookings').send({ flightNumber: 'GW999', passengers: [ada] });
    expect(res.status).toBe(404);
  });
});

describe('GET /bookings/:reference', () => {
  it('returns a booking by reference', async () => {
    const created = await request(app).post('/bookings').send({ flightNumber: 'GW101', passengers: [ada] });
    const res = await request(app).get(`/bookings/${created.body.reference}`);
    expect(res.status).toBe(200);
    expect(res.body.passengers).toEqual([ada]);
  });

  it('rejects a malformed reference', async () => {
    const res = await request(app).get('/bookings/abc');
    expect(res.status).toBe(400);
  });
});

describe('DELETE /bookings/:reference', () => {
  it('cancels a booking and gives the seats back', async () => {
    const created = await request(app).post('/bookings').send({ flightNumber: 'GW102', passengers: [ada, grace] });
    expect(stores.flights.get('GW102')?.seatsAvailable).toBe(13);

    const res = await request(app).delete(`/bookings/${created.body.reference}`);
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('cancelled');
    expect(stores.flights.get('GW102')?.seatsAvailable).toBe(15);
  });
});
