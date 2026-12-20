import 'server-only';
// Assignment 4: data access layer. Server Components and Server Actions call these functions directly
// instead of fetching this app's own public API over HTTP, so no request from the server has to be "trusted".
import { COURSES, me, TAKEN_EMAILS } from '@/lib/server/mock-db';
import type { Course, Department } from '@/lib/api';
import type { Profile } from '@/features/profile/schema';

/** The Lab 11 loading/empty/error demos stay available in development, or when explicitly enabled. */
export const stateDemosEnabled = () =>
  process.env.NODE_ENV !== 'production' || process.env.ENABLE_STATE_DEMOS === '1';

export async function listCourses(departments: Department[], q = '', simulate?: string): Promise<Course[]> {
  const sim = stateDemosEnabled() ? simulate : undefined;
  await new Promise(r => setTimeout(r, sim === 'slow' ? 3000 : 600));
  if (sim === 'empty') return [];
  if (sim === 'error') throw new Error('Simulated database outage');
  const query = q.toLowerCase();
  return COURSES.filter(c => (departments.length ? departments.includes(c.department) : true))
    .filter(c => (query ? c.title.toLowerCase().includes(query) || c.code.toLowerCase().includes(query) : true));
}

export async function getProfile(): Promise<Profile> {
  return { name: me.name, email: me.email, semester: me.semester }; // DTO: only the fields the form needs
}

export type UpdateResult =
  | { ok: true; data: Profile }
  | { ok: false; status: 409 | 503; code: string; message: string; field?: 'email' };

export async function updateProfileData(p: Profile): Promise<UpdateResult> {
  await new Promise(r => setTimeout(r, 500));
  if (TAKEN_EMAILS.has(p.email.toLowerCase())) {
    return { ok: false, status: 409, code: 'EMAIL_TAKEN', message: 'This email is already used by another student', field: 'email' };
  }
  if (p.name.toLowerCase() === 'crash') {
    return { ok: false, status: 503, code: 'INTERNAL', message: 'Profile service is unavailable, try again later' };
  }
  Object.assign(me, { name: p.name, email: p.email, semester: p.semester });
  return { ok: true, data: await getProfile() };
}
