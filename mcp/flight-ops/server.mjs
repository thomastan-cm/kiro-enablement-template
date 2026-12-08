#!/usr/bin/env node
// Ghostwing Air flight-ops MCP server.
// A local (stdio) MCP server that gives the agent read-only access to operational data:
// flight status, disruptions and airport conditions. The data is mock data in ops-data.json.
import { readFileSync } from 'node:fs';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const ops = JSON.parse(readFileSync(new URL('./ops-data.json', import.meta.url), 'utf8'));

const asText = (value) => ({ content: [{ type: 'text', text: JSON.stringify(value, null, 2) }] });
const notFound = (message) => ({ content: [{ type: 'text', text: message }], isError: true });
const readOnly = { readOnlyHint: true, openWorldHint: false };

const server = new McpServer({ name: 'ghostwing-flight-ops', version: '1.0.0' });

server.registerTool(
  'get_flight_status',
  {
    title: 'Get flight status',
    description: 'Live operational status for one Ghostwing Air flight: on time, delayed or cancelled, with gate and reason.',
    inputSchema: { flightNumber: z.string().regex(/^GW\d{3}$/i).describe('Flight number, for example GW101') },
    annotations: readOnly,
  },
  async ({ flightNumber }) => {
    const key = flightNumber.toUpperCase();
    const status = ops.flights[key];
    return status ? asText({ flightNumber: key, ...status, updatedAt: ops.updatedAt }) : notFound(`No operational data for ${key}.`);
  },
);

server.registerTool(
  'list_disruptions',
  {
    title: 'List disruptions',
    description: 'Every delayed or cancelled Ghostwing Air flight, optionally for one departure date (YYYY-MM-DD).',
    inputSchema: { date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('Departure date, for example 2026-12-18') },
    annotations: readOnly,
  },
  async ({ date }) => {
    const disruptions = Object.entries(ops.flights)
      .filter(([, status]) => status.status !== 'on_time')
      .filter(([, status]) => (date ? status.date === date : true))
      .map(([flightNumber, status]) => ({ flightNumber, ...status }));
    return asText({ updatedAt: ops.updatedAt, total: disruptions.length, disruptions });
  },
);

server.registerTool(
  'get_airport_conditions',
  {
    title: 'Get airport conditions',
    description: 'Current weather, delay risk and advisories at an airport Ghostwing Air serves.',
    inputSchema: { airport: z.string().length(3).describe('IATA airport code, for example SFO') },
    annotations: readOnly,
  },
  async ({ airport }) => {
    const code = airport.toUpperCase();
    const conditions = ops.airports[code];
    return conditions ? asText({ airport: code, ...conditions }) : notFound(`Ghostwing Air does not serve ${code}.`);
  },
);

await server.connect(new StdioServerTransport());
