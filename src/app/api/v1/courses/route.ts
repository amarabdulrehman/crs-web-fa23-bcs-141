// Mock CRS API: GET /api/v1/courses?department=CS&simulate=error|slow
import { NextResponse, type NextRequest } from 'next/server';
import { COURSES } from '@/lib/server/mock-db';
import { DEPARTMENTS, isDepartment } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const simulate = sp.get('simulate');
  await new Promise(r => setTimeout(r, simulate === 'slow' ? 3000 : 600)); // makes loading.tsx visible

  if (simulate === 'empty') return NextResponse.json({ data: [], meta: { total: 0 } });
  if (simulate === 'error') {
    return NextResponse.json({ error: { code: 'INTERNAL', message: 'Simulated database outage' } }, { status: 500 });
  }

  const departments = (sp.get('department') ?? '').split(',').filter(Boolean);
  const bad = departments.filter(d => !isDepartment(d));
  if (bad.length) {
    return NextResponse.json(
      { error: { code: 'VALIDATION', message: `department must be one of: ${DEPARTMENTS.join(', ')}` } },
      { status: 422 },
    );
  }
  const q = (sp.get('q') ?? '').toLowerCase();
  const data = COURSES.filter(c => (departments.length ? departments.includes(c.department) : true))
    .filter(c => (q ? c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) : true));
  return NextResponse.json({ data, meta: { total: data.length } });
}
