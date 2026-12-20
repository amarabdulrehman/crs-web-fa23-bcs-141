// URL-state filter built from plain links: works without JavaScript, survives reloads,
// and every option is a shareable URL (?department=CS).
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { DEPARTMENTS } from '@/lib/api';

const OPTIONS = [['', 'All'], ...DEPARTMENTS.map(d => [d, d])] as const;

export default function DepartmentFilter({ current }: { current: string | null }) {
  return (
    <nav aria-label="Filter by department" className="flex flex-wrap items-center gap-2">
      {OPTIONS.map(([value, label]) => {
        const active = (current ?? '') === value;
        return (
          <Link
            key={label}
            href={value ? `/courses?department=${value}` : '/courses'}
            replace
            prefetch={false}
            scroll={false}
            aria-current={active ? 'page' : undefined}
            className={buttonVariants({ size: 'sm', variant: active ? 'default' : 'outline' })}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
