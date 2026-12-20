import { z } from 'zod';

// Shared by the form (client courtesy check) and the API route (real check).
export const profileSchema = z.object({
  name: z.string().trim().min(3, 'Name must be at least 3 characters').max(60, 'Name must be at most 60 characters')
    .regex(/^[A-Za-z][A-Za-z .'-]*$/, 'Use letters, spaces, dots, hyphens or apostrophes only'),
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address'))
    .refine(e => e.endsWith('.edu.pk'), 'Use your university email (ending in .edu.pk)'),
  semester: z.number({ error: 'Semester is required' }).int('Semester must be a whole number')
    .min(1, 'Semester 1–8').max(8, 'Semester 1–8'),
});

export type ProfileInput = z.input<typeof profileSchema>;
export type Profile = z.output<typeof profileSchema>;
export const PROFILE_FIELDS = ['name', 'email', 'semester'] as const;
export type ProfileField = (typeof PROFILE_FIELDS)[number];
