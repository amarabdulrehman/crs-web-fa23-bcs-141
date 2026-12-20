// Mock CRS API: GET/PATCH /api/v1/students/me.
// Assignment 4 (B2): authorization is checked inside the Route Handler, not left to the UI or middleware.
import { NextResponse, type NextRequest } from 'next/server';
import { profileSchema } from '@/features/profile/schema';
import { getProfile, updateProfileData } from '@/lib/server/crs';
import { getSession } from '@/lib/server/session';
import { rateLimit, tooManyRequests } from '@/lib/server/rate-limit';

export const dynamic = 'force-dynamic';

const unauthorized = () =>
  NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Sign in to access your profile' } }, { status: 401 });

export async function GET(req: NextRequest) {
  const rl = rateLimit(req);
  if (rl.limited) return tooManyRequests(rl.retryAfter);
  if (!(await getSession())) return unauthorized();
  return NextResponse.json({ data: await getProfile() });
}

export async function PATCH(req: NextRequest) {
  const rl = rateLimit(req);
  if (rl.limited) return tooManyRequests(rl.retryAfter);
  if (!(await getSession())) return unauthorized();

  const parsed = profileSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({
      error: {
        code: 'VALIDATION',
        message: 'Request body failed validation',
        details: parsed.error.issues.map(i => ({ field: String(i.path[0] ?? ''), message: i.message })),
      },
    }, { status: 400 });
  }
  const result = await updateProfileData(parsed.data);
  if (!result.ok) {
    return NextResponse.json({
      error: { code: result.code, message: result.message, details: result.field ? [{ field: result.field, message: result.message }] : undefined },
    }, { status: result.status });
  }
  return NextResponse.json({ data: result.data });
}
