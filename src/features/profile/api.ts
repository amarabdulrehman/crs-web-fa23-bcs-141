import 'server-only';
import { getProfile } from '@/lib/server/crs';
import type { Profile } from './schema';

// Reads through the data access layer instead of calling the public API over HTTP.
export async function getMyProfile(): Promise<Profile> {
  return getProfile();
}
