import 'server-only';
// Assignment 4 (B4): fixed-window rate limiter, per client IP.
// Counters live in memory, so they are per server instance; production with many instances needs a shared store (e.g. Upstash Redis).
const hits = new Map<string, { count: number; start: number }>();

export function rateLimit(req: Request, limit = 10, windowMs = 60_000) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.start > windowMs) {
    hits.set(ip, { count: 1, start: now });
    return { limited: false, retryAfter: 0 };
  }
  entry.count += 1;
  return { limited: entry.count > limit, retryAfter: Math.ceil((entry.start + windowMs - now) / 1000) };
}

export function tooManyRequests(retryAfter: number) {
  return Response.json(
    { error: { code: 'RATE_LIMITED', message: 'Too many requests, try again later' } },
    { status: 429, headers: { 'Retry-After': String(retryAfter) } },
  );
}
