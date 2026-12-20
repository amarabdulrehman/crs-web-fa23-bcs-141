'use server';
// Server Action: a public POST endpoint, so it validates again and never trusts the client.
import { revalidatePath } from 'next/cache';
import { apiUrl, type ApiError } from '@/lib/api';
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

  let res: Response;
  try {
    res = await fetch(apiUrl('/api/v1/students/me'), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...(process.env.API_KEY ? { 'x-api-key': process.env.API_KEY } : {}) },
      body: JSON.stringify(parsed.data),
      cache: 'no-store',
    });
  } catch {
    return { ok: false, code: 'NETWORK', message: 'Could not reach the CRS API. Check your connection and try again.', fieldErrors: {} };
  }

  if (res.ok) {
    revalidatePath('/profile');
    return { ok: true, message: 'Profile saved.' };
  }

  // Map the API error envelope back onto the form.
  const body = (await res.json().catch(() => null)) as ApiError | null;
  const fieldErrors: Partial<Record<ProfileField, string>> = {};
  for (const d of body?.error.details ?? []) {
    if (PROFILE_FIELDS.includes(d.field as ProfileField)) fieldErrors[d.field as ProfileField] = d.message;
  }
  return {
    ok: false,
    code: body?.error.code ?? `HTTP_${res.status}`,
    message: body?.error.message ?? `The CRS API responded ${res.status}.`,
    fieldErrors,
  };
}
