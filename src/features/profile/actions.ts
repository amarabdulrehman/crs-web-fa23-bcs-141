'use server';
// Server Action: a public POST endpoint, so it validates again and never trusts the client.
import { revalidatePath } from 'next/cache';
import { updateProfileData } from '@/lib/server/crs';
import { PROFILE_FIELDS, profileSchema, type ProfileField } from './schema';

export type ActionResult =
  | { ok: true; message: string }
  | { ok: false; code: string; message: string; fieldErrors: Partial<Record<ProfileField, string>> };

export async function updateProfile(input: unknown): Promise<ActionResult> {
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ProfileField, string>> = {};
    for (const i of parsed.error.issues) {
      const f = i.path[0] as ProfileField;
      if (PROFILE_FIELDS.includes(f) && !fieldErrors[f]) fieldErrors[f] = i.message;
    }
    return { ok: false, code: 'VALIDATION', message: 'Please fix the highlighted fields.', fieldErrors };
  }

  // Calls the data access layer directly (no HTTP round trip to this app's own API).
  const result = await updateProfileData(parsed.data);
  if (result.ok) {
    revalidatePath('/profile');
    return { ok: true, message: 'Profile saved.' };
  }
  const fieldErrors: Partial<Record<ProfileField, string>> = result.field ? { [result.field]: result.message } : {};
  return { ok: false, code: result.code, message: result.message, fieldErrors };
}
