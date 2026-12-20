// Task 3: the state table for this app, rendered as an accessible table (also in STATE_TABLE.md).
import type { Metadata } from 'next';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export const metadata: Metadata = { title: 'State table' };

const ROWS: [string, string, string, string][] = [
  ['Course list', 'Server state', 'src/features/courses/api.ts → (app)/courses/page.tsx', 'Fetched on the server per request; never copied into useState.'],
  ['Student profile (saved)', 'Server state', 'src/features/profile/api.ts → (app)/profile/page.tsx', 'Loaded on the server, passed to the form as defaultValues; revalidatePath after save.'],
  ['Department filter', 'URL state', 'searchParams in (app)/courses/page.tsx, written by features/courses/DepartmentFilter.tsx', 'Survives reload and back button, shareable link (?department=CS).'],
  ['Profile field values', 'Form state', 'react-hook-form in features/profile/ProfileForm.tsx', 'Uncontrolled inputs, so typing does not re-render the page.'],
  ['Field and server errors', 'Form state', 'formState.errors / setError in ProfileForm.tsx', 'zod messages on the client; API details mapped back with setError.'],
  ['Submitting / saved flags', 'Form state', 'formState.isSubmitting, isSubmitSuccessful', 'Disables the button and announces the result.'],
  ['Sidebar collapsed', 'UI state', 'useState in components/shell/AppShell.tsx', 'Local to the shell; nothing else needs it.'],
  ['Mobile menu open', 'UI state', 'useState in components/shell/AppShell.tsx', 'Closed by onNavigate and by Esc.'],
  ['Theme (light/dark/system)', 'UI state', 'next-themes (localStorage) via components/shell/ThemeToggle.tsx', 'Persisted on the device; class set before hydration.'],
  ['Course list loading', 'UI state', 'keyed <Suspense> in courses/page.tsx', 'Table skeleton while the server fetches the filtered list.'],
  ['Signed-in user and role', 'Auth state', 'Auth.js session (Lab 12)', 'Not built yet; a demo student is used by the mock API.'],
];

export default function StateTablePage() {
  return (
    <section aria-labelledby="state-heading" className="space-y-4">
      <h1 id="state-heading" className="text-2xl font-semibold">State table</h1>
      <p className="max-w-prose text-sm text-muted-foreground">
        Every piece of state has exactly one home. Server data is never duplicated into client state,
        shareable view settings live in the URL, and client components are kept small.
      </p>
      <Table>
        <TableCaption>State items in this app, their category, and the file that owns them</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">State item</TableHead>
            <TableHead scope="col">Category</TableHead>
            <TableHead scope="col">Owner file</TableHead>
            <TableHead scope="col" className="hidden lg:table-cell">Why here</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map(([item, cat, owner, why]) => (
            <TableRow key={item}>
              <TableCell className="font-medium whitespace-normal">{item}</TableCell>
              <TableCell>{cat}</TableCell>
              <TableCell className="font-mono text-xs whitespace-normal">{owner}</TableCell>
              <TableCell className="hidden whitespace-normal lg:table-cell">{why}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
