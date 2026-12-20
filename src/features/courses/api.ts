import 'server-only';
import { apiUrl, type Course, type Department } from '@/lib/api';

export async function getCourses(department: Department | null, simulate?: string): Promise<Course[]> {
  const qs = new URLSearchParams();
  if (department) qs.set('department', department);
  if (simulate) qs.set('simulate', simulate);
  const res = await fetch(apiUrl(`/api/v1/courses?${qs}`), { cache: 'no-store' });
  if (!res.ok) throw new Error(`CRS API responded ${res.status}`);
  const body = (await res.json()) as { data: Course[] };
  return body.data;
}
