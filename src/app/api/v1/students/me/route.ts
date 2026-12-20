// Mock CRS API: GET/PATCH /api/v1/students/me. The server validates again: client validation is only a courtesy.
import { NextResponse, type NextRequest } from 'next/server';
import { me, TAKEN_EMAILS } from '@/lib/server/mock-db';
import { profileSchema } from '@/features/profile/schema';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({ data: me });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({
      error: {
        code: 'VALIDATION',
        message: 'Request body failed validation',
        details: parsed.error.issues.map(i => ({ field: String(i.path[0] ?? ''), message: i.message })),
      },
    }, { status: 422 });
  }
  await new Promise(r => setTimeout(r, 500));
  const { name, email, semester } = parsed.data;
  if (TAKEN_EMAILS.has(email.toLowerCase())) {
    return NextResponse.json({
      error: { code: 'EMAIL_TAKEN', message: 'This email is already used by another student',
        details: [{ field: 'email', message: 'This email is already used by another student' }] },
    }, { status: 409 });
  }
  if (name.toLowerCase() === 'crash') {
    return NextResponse.json({ error: { code: 'INTERNAL', message: 'Profile service is unavailable, try again later' } }, { status: 503 });
  }
  Object.assign(me, { name, email, semester });
  return NextResponse.json({ data: me });
}
