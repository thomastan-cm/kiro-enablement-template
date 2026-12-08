import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import type { Flight } from '../src/types';

let app: ReturnType<typeof createApp>;

beforeEach(() => {
  app = createApp();
});

const numbers = (flights: Flight[]) => flights.map((flight) => flight.flightNumber);

describe('GET /health and /airports', () => {
  it('reports the service is up', async () => {
    const res = await request(app).get('/health');
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('lists the six airports Ghostwing Air serves', async () => {
    const res = await request(app).get('/airports');
    expect(res.body.total).toBe(6);
  });
});

describe('GET /flights', () => {
  it('returns every flight, earliest first', async () => {
    const res = await request(app).get('/flights');
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(10);
    expect(res.body.items[0].flightNumber).toBe('GW205');
  });

  it('filters by route and date', async () => {
    const res = await request(app).get('/flights?from=sfo&to=JFK&date=2026-12-18');
    expect(numbers(res.body.items)).toEqual(['GW101']);
  });

  it('rejects an unknown airport with a JSON error', async () => {
    const res = await request(app).get('/flights?from=XXX');
    expect(res.status).toBe(400);
    expect(res.body.details).toContain('from must be a known airport code, such as SFO');
  });
});

describe('GET /flights/:flightNumber', () => {
  it('returns one flight', async () => {
    const res = await request(app).get('/flights/gw420');
    expect(res.status).toBe(200);
    expect(res.body.origin).toBe('SFO');
  });

  it('returns a JSON 404 for an unknown flight', async () => {
    const res = await request(app).get('/flights/GW999');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Flight not found' });
  });
});

describe('GET /flights/:flightNumber/quote', () => {
  it('prices a premium booking for two passengers with one bag', async () => {
    const res = await request(app).get('/flights/GW101/quote?cabin=premium&passengers=2&bags=1');
    expect(res.status).toBe(200);
    expect(res.body.fare.totalCents).toBe(79336);
  });

  it('rejects an unknown cabin', async () => {
    const res = await request(app).get('/flights/GW101/quote?cabin=first');
    expect(res.status).toBe(400);
  });
});
