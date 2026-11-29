import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

const DEFAULT_FOUNDER_EMAIL = 'mustaqeemshaikh004@gmail.com';
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function createFounderToken(email: string, secret: string): string {
  const exp = Date.now() + TOKEN_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ email, exp }), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyFounderToken(token: string, secret: string): { email: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (!safeEqual(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      email?: string;
      exp?: number;
    };
    if (!parsed.email || !parsed.exp || Date.now() > parsed.exp) {
      return null;
    }
    return { email: parsed.email };
  } catch {
    return null;
  }
}

async function readJsonBody(req: IncomingMessage & { body?: unknown }): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  return JSON.parse(raw) as Record<string, unknown>;
}

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export default async function handler(
  req: IncomingMessage & { body?: unknown },
  res: ServerResponse
) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const configuredPasskey = process.env.FOUNDER_PASSKEY;
  if (!configuredPasskey || configuredPasskey.trim().length < 6) {
    sendJson(res, 503, {
      configured: false,
      error:
        'Founder passkey is not configured yet. Set FOUNDER_PASSKEY (min 6 chars) in AI Studio Secrets or Vercel Environment Variables.',
    });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON payload' });
    return;
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const passkey = typeof body.passkey === 'string' ? body.passkey : '';
  const expectedEmail = (process.env.FOUNDER_EMAIL || DEFAULT_FOUNDER_EMAIL).trim().toLowerCase();

  if (!email || !passkey) {
    sendJson(res, 400, { error: 'Founder email and passkey are required.' });
    return;
  }

  if (!safeEqual(email, expectedEmail) || !safeEqual(passkey, configuredPasskey)) {
    sendJson(res, 401, { error: 'Unauthorized: invalid founder credentials.' });
    return;
  }

  const token = createFounderToken(expectedEmail, configuredPasskey);
  sendJson(res, 200, { authorized: true, email: expectedEmail, token });
}
