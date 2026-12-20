import 'server-only';
import { apiUrl } from '@/lib/api';
import type { Profile } from './schema';

export async function getMyProfile(): Promise<Profile> {
  const res = await fetch(apiUrl('/api/v1/students/me'), { cache: 'no-store' });
  if (!res.ok) throw new Error(`CRS API responded ${res.status}`);
  return ((await res.json()) as { data: Profile }).data;
}
