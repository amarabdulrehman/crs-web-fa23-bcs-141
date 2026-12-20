// Shared types and helpers for talking to the CRS API (Lab 3–6).
export const DEPARTMENTS = ['CS', 'SE', 'AI', 'DS'] as const;
export type Department = (typeof DEPARTMENTS)[number];

export type Course = {
  code: string;
  title: string;
  department: Department;
  creditHours: number;
  capacity: number;
  enrolled: number;
  instructor: string;
};

export type ApiError = {
  error: { code: string; message: string; details?: { field: string; message: string }[] };
};

/** Server-only base URL of the CRS API. Defaults to the mock API bundled in this app. */
export function apiUrl(path: string) {
  const base = process.env.API_URL ?? `http://localhost:${process.env.PORT ?? 3001}`;
  return `${base}${path}`;
}

export function isDepartment(v: unknown): v is Department {
  return typeof v === 'string' && (DEPARTMENTS as readonly string[]).includes(v);
}
