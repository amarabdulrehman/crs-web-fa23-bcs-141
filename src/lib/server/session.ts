import 'server-only';
// Assignment 4 (B2): server-side session check used by Route Handlers.
// The session cookie is "<studentEmail>.<hmac>" signed with SESSION_SECRET. Login arrives in Lab 12;
// until then no valid session exists, so the API fails closed (401) instead of serving the profile to anyone.
import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'node:crypto';

export async function getSession(): Promise<{ email: string } | null> {
  const secret = process.env.SESSION_SECRET;
  const raw = (await cookies()).get('crs_session')?.value;
  if (!secret || !raw) return null;
  const i = raw.lastIndexOf('.');
  if (i < 1) return null;
  const email = raw.slice(0, i), sig = raw.slice(i + 1);
  const expected = createHmac('sha256', secret).update(email).digest('hex');
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  return { email };
}
