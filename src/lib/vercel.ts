/**
 * The parts of a Vercel function's request and response used here. Declared by hand because
 * @vercel/node, which has the full types, brings in packages with known vulnerabilities
 */

import type { IncomingMessage, ServerResponse } from 'http';

export type VercelRequest = IncomingMessage & {
  query: Partial<Record<string, string | string[]>>;
};

export type VercelResponse = ServerResponse & {
  status(code: number): VercelResponse;
  send(body: string): VercelResponse;
};
