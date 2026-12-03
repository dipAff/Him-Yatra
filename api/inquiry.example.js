/**
 * Him Yatra — Reference Serverless Backend Handler (e.g., Vercel / Netlify Function)
 * Never expose SMTP credentials, Turnstile secret keys, or API tokens in front-end code.
 * Required environment variables (.env on server only):
 *   ALLOWED_ORIGIN=https://himyatra.in
 *   TURNSTILE_SECRET_KEY=...
 *   SMTP_HOST=...
 *   SMTP_USER=...
 *   SMTP_PASS=...
 */

const crypto = require('crypto');

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_IP = 5;
const ipHits = new Map();

function sanitize(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, maxLen);
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip) || { count: 0, resetAt: now + RATE_WINDOW_MS };
  if (now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  ipHits.set(ip, entry);
  return entry.count > MAX_REQUESTS_PER_IP;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // CSRF / Origin verification
  const origin = req.headers.origin || '';
  const allowedOrigin = process.env.ALLOWED_ORIGIN || 'https://himyatra.in';
  if (origin !== allowedOrigin) {
    return res.status(403).json({ error: 'Invalid request origin' });
  }

  // Rate limiting by client IP
  const clientIp = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  const body = req.body || {};

  // Honeypot check (must be empty)
  if (body.company_fax) {
    return res.status(200).json({ ok: true });
  }

  // Cloudflare Turnstile verification
  const turnstileToken = sanitize(body.turnstileToken, 2048);
  if (!turnstileToken || !process.env.TURNSTILE_SECRET_KEY) {
    return res.status(400).json({ error: 'CAPTCHA verification required' });
  }

  const verifyResp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: turnstileToken,
      remoteip: clientIp,
    }),
  });
  const verifyData = await verifyResp.json();
  if (!verifyData.success) {
    return res.status(403).json({ error: 'CAPTCHA validation failed' });
  }

  // Strict server-side validation & sanitization
  const fullName = sanitize(body.fullName, 80);
  const phone = sanitize(body.phone, 20).replace(/[\s\-().]/g, '').replace(/^(\+91|91|0)/, '');
  const email = sanitize(body.email, 120);
  const notes = sanitize(body.notes, 500);
  const consent = body.consentAccepted === true;

  if (fullName.length < 2 || !/^[6-9]\d{9}$/.test(phone) || !consent) {
    return res.status(400).json({ error: 'Invalid inquiry fields or missing DPDP consent' });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  const refCode = 'HY-' + crypto.randomInt(100000, 999999);

  // Send via server-side SMTP / transactional API using process.env.SMTP_* (never client-side)
  return res.status(200).json({
    ok: true,
    refCode,
    message: 'Inquiry received securely',
  });
};
