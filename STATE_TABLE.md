# State table: CUI Registration (Lab 11, Task 3)

| State item | Category | Owner file | Why here |
|---|---|---|---|
| Course list | Server state | `src/features/courses/api.ts` → `src/app/(app)/courses/page.tsx` | Fetched on the server per request, never copied into `useState`. |
| Student profile (saved) | Server state | `src/features/profile/api.ts` → `src/app/(app)/profile/page.tsx` | Loaded on the server and given to the form as `defaultValues`; `revalidatePath('/profile')` after a save. |
| Department filter | URL state | `searchParams` in `courses/page.tsx`, written by `features/courses/DepartmentFilter.tsx` | Survives reload and Back, and the link can be shared (`?department=CS`). |
| Profile field values | Form state | react-hook-form in `features/profile/ProfileForm.tsx` | Uncontrolled inputs, so typing does not re-render the page. |
| Field and server errors | Form state | `formState.errors` / `setError` in `ProfileForm.tsx` | zod messages on the client; API `details[]` mapped back onto fields, the rest onto `root.server`. |
| Submitting / saved flags | Form state | `formState.isSubmitting`, `isSubmitSuccessful` | Disables the button and announces the result. |
| Sidebar collapsed | UI state | `useState` in `components/shell/AppShell.tsx` | Local to the shell; nothing else needs it. |
| Mobile menu open | UI state | `useState` in `components/shell/AppShell.tsx` | Closed by `onNavigate` and by Esc. |
| Theme (light / dark / system) | UI state | next-themes (localStorage) via `components/shell/ThemeToggle.tsx` | Kept on the device; the class is set before hydration (`suppressHydrationWarning`). |
| Course list loading | UI state | keyed `<Suspense>` in `courses/page.tsx` | Table skeleton while the server fetches the filtered list. |
| Signed-in user and role | Auth state | Auth.js session (Lab 12) | Not built yet; the mock API uses one demo student. |

## Dark-mode contrast

The shadcn neutral palette was adjusted in `src/app/globals.css` so text passes WCAG AA (4.5:1) in both themes:

| Token | Theme | Before | After | Reason |
|---|---|---|---|---|
| `--muted-foreground` | light | `oklch(0.556 0 0)` | `oklch(0.48 0 0)` | Hint text on `--muted` backgrounds (active nav item, hover rows) was about 4.3:1. |
| `--destructive` | light | `oklch(0.577 0.245 27)` | `oklch(0.5 0.2 27)` | Red error text and the "Full" badge on its light red tint. |
| `--muted-foreground` | dark | `oklch(0.708 0 0)` | `oklch(0.75 0 0)` | More margin for hint text on `--card` / `--muted`. |
| `--border` | dark | 10% white | 18% white | Input borders need 3:1 against the background (WCAG 1.4.11). |

Lighthouse accessibility: **100** on `/courses`, `/profile` and `/state-table` in light mode, and **100** on `/courses` and `/profile` in dark mode (`--blink-settings=preferredColorScheme=0`). The reports are in `docs/lighthouse/`.
