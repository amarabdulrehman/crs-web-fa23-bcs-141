// Task 1: course catalogue. Server component; the department filter is URL state (?department=CS).
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { SearchX } from 'lucide-react';
import { getCourses } from '@/features/courses/api';
import CourseTable from '@/features/courses/CourseTable';
import CourseTableSkeleton from '@/features/courses/CourseTableSkeleton';
import DepartmentFilter from '@/features/courses/DepartmentFilter';
import { isDepartment, type Department } from '@/lib/api';

export const metadata: Metadata = { title: 'Courses' };

type SP = Promise<{ department?: string; simulate?: string }>;

export default async function CoursesPage({ searchParams }: { searchParams: SP }) {
  const { department: raw, simulate } = await searchParams; // a Promise in Next.js 15
  const department = isDepartment(raw) ? raw : null;

  return (
    <section aria-labelledby="courses-heading" className="space-y-4">
      <div>
        <h1 id="courses-heading" className="text-2xl font-semibold">Course catalogue</h1>
        <p className="text-sm text-muted-foreground">Fall 2026 offerings. The filter lives in the URL, so it survives reloads and can be shared.</p>
      </div>
      <DepartmentFilter current={department} />
      {/* Keyed on the query so every filter change shows the skeleton while the server fetches. */}
      <Suspense key={`${department ?? 'all'}-${simulate ?? ''}`} fallback={<CourseTableSkeleton />}>
        <CourseResults department={department} simulate={simulate} />
      </Suspense>
      <p className="text-xs text-muted-foreground">
        Test the states: <Link className="underline" href="/courses?simulate=slow">slow API</Link> ·{' '}
        <Link className="underline" href="/courses?simulate=empty">empty</Link> ·{' '}
        <Link className="underline" href="/courses?simulate=error">API error</Link>
      </p>
    </section>
  );
}

async function CourseResults({ department, simulate }: { department: Department | null; simulate?: string }) {
  const courses = await getCourses(department, simulate);
  if (courses.length === 0) {
    return (
      <div role="status" className="flex flex-col items-center gap-2 rounded-lg border border-dashed p-10 text-center">
        <SearchX aria-hidden className="size-8 text-muted-foreground" />
        <h2 className="font-medium">No courses found</h2>
        <p className="text-sm text-muted-foreground">No course matches this filter.</p>
        <Link href="/courses" className="text-sm underline underline-offset-4">Show all departments</Link>
      </div>
    );
  }
  return <CourseTable courses={courses} department={department} />;
}
