// Mock CRS API: GET /api/v1/courses?department=CS&q=web
// Assignment 4: the query string is validated with a schema (B3) and the endpoint is rate limited (B4).
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { DEPARTMENTS } from '@/lib/api';
import { listCourses, stateDemosEnabled } from '@/lib/server/crs';
import { rateLimit, tooManyRequests } from '@/lib/server/rate-limit';

export const dynamic = 'force-dynamic';

const QuerySchema = z.object({
  department: z.string().max(20).optional()
    .transform(v => (v ?? '').split(',').filter(Boolean))
    .pipe(z.array(z.enum(DEPARTMENTS)).max(DEPARTMENTS.length)),
  q: z.string().trim().max(50).regex(/^[\w .-]*$/).optional(),
  simulate: z.enum(['slow', 'empty', 'error']).optional()
    .refine(v => v === undefined || stateDemosEnabled(), 'simulate is disabled in production'),
}).strict();

export async function GET(req: NextRequest) {
  const rl = rateLimit(req);
  if (rl.limited) return tooManyRequests(rl.retryAfter);

  const parsed = QuerySchema.safeParse(Object.fromEntries(req.nextUrl.searchParams));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 'VALIDATION', message: 'Invalid query parameters' } }, { status: 400 });
  }
  const { department, q, simulate } = parsed.data;
  try {
    const data = await listCourses(department, q, simulate);
    return NextResponse.json({ data, meta: { total: data.length } });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL', message: 'Something went wrong' } }, { status: 500 });
  }
}
