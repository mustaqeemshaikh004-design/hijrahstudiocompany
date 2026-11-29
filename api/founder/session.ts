import type { IncomingMessage, ServerResponse } from 'node:http';
import { verifyFounderToken } from './verify.ts';

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const configuredPasskey = process.env.FOUNDER_PASSKEY;
  if (!configuredPasskey || configuredPasskey.trim().length < 6) {
    sendJson(res, 200, { authorized: false, configured: false });
    return;
  }

  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    sendJson(res, 200, { authorized: false, configured: true });
    return;
  }

  const verified = verifyFounderToken(token, configuredPasskey);
  if (!verified) {
    sendJson(res, 200, { authorized: false, configured: true });
    return;
  }

  sendJson(res, 200, { authorized: true, configured: true, email: verified.email });
}
