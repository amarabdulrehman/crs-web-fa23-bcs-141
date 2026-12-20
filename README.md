# CSC337 Lab 11: UI Shell and Component Architecture (graded tasks)

Next.js 15 (App Router) + Tailwind v4 + shadcn/ui + react-hook-form + zod + next-themes.

## Run

```bash
npm install
npm run dev        # http://localhost:3001
# or: npm run build && npm start
```

The app ships a **mock CRS API** (`src/app/api/v1/...`, same response shapes as the Lab 3–6 API), so it runs on its own.
To use your real CRS API instead, create `.env.local` with `API_URL=http://localhost:3000` (and `API_KEY=...` if your API needs it).

## Task 1: Course catalogue (`/courses`)
- `src/app/(app)/courses/page.tsx`: a **server component** that awaits `searchParams` (a Promise in Next 15) and fetches courses.
- **Department filter in the URL**: `features/courses/DepartmentFilter.tsx` is a tiny client component that calls `router.replace('?department=CS')`. Reload `/courses?department=CS` and the filter is still there.
- shadcn **Table** (`features/courses/CourseTable.tsx`) with a **Badge** for seats left (`SeatsBadge.tsx`: Full / "n seats left").
- **Loading** state: a `<Suspense>` boundary keyed on the filter shows a table skeleton on every filter change (`profile/loading.tsx` covers the profile route); try `/courses?simulate=slow`.
- **Empty** state: `/courses?simulate=empty`.
- **Error** state: `courses/error.tsx` (client component with `reset`), or try `/courses?simulate=error`. The shell stays mounted.

## Task 2: Student profile form (`/profile`)
- `features/profile/schema.ts`: zod schema (name, `.edu.pk` email, semester 1–8) shared by the client and the API.
- `features/profile/ProfileForm.tsx`: react-hook-form + `zodResolver`, field-level errors with `aria-invalid` / `aria-describedby` / `role="alert"`, `valueAsNumber` on semester.
- **Server-error mapping**: `features/profile/actions.ts` (Server Action) calls `PATCH /api/v1/students/me`, which validates again. Its error envelope `{ error: { code, message, details[] } }` is mapped back with `setError(field)` and `setError('root.server')`.
  - Email `taken@cuilahore.edu.pk` → 409 `EMAIL_TAKEN` on the email field.
  - Name `crash` → 503 shown as a form-level error.
- Lighthouse accessibility **100** (reports in `docs/lighthouse/`).

## Task 3: Dark mode + state table
- `next-themes` `ThemeProvider` in `src/app/layout.tsx`, `ThemeToggle` in the top bar, `suppressHydrationWarning` on `<html>`.
- Palette tokens adjusted for WCAG AA in both themes; see [STATE_TABLE.md](STATE_TABLE.md#dark-mode-contrast).
- State table: [STATE_TABLE.md](STATE_TABLE.md), also rendered at `/state-table`.

## Structure (feature folders, no cross-feature imports)
```
src/
  app/                     routes and layouts only (thin)
    (app)/layout.tsx       renders <AppShell>, the only client boundary of the layout
    (app)/courses/         page (Suspense skeleton), error
    (app)/profile/         page, loading, error
    (app)/state-table/     page
    api/v1/                mock CRS API
  components/ui/           shadcn primitives
  components/shell/        AppShell, ThemeToggle
  features/courses/        api.ts, CourseTable, DepartmentFilter, SeatsBadge
  features/profile/        schema.ts, actions.ts, api.ts, ProfileForm
  lib/                     api.ts (types, API_URL), utils.ts, server/mock-db.ts
```

## Viva answers
- **Why is the filter in the URL and not in `useState`?** URL state survives reload and the Back button, the link can be shared, and the server component can read it to fetch only the right rows. `useState` is lost on reload and cannot be read on the server.
- **Why is client validation not enough?** Anyone can skip the browser and call the Server Action or API directly (curl, DevTools). The client check is a courtesy for fast feedback; the API validates again and is the real check (here `PATCH /students/me` runs the same zod schema and also checks the database, for example `EMAIL_TAKEN`).
- **Which component is the client boundary and why is it small?** `AppShell` (sidebar/sheet UI state), plus the small islands `DepartmentFilter`, `ProfileForm` and `ThemeToggle`. Pages, the table and the badges stay server components, so their code and data fetching never ship to the browser. That keeps first-load JS small (`/courses` is about 3 kB of page JS).
