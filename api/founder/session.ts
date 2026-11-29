import type { IncomingMessage, ServerResponse } from 'node:http';
import { sendJson, verifyFounderToken } from './_auth';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const configuredPasskey = process.env.FOUNDER_PASSKEY?.trim();
  if (!configuredPasskey || configuredPasskey.length < 6) {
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
