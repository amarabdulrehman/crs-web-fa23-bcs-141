import 'server-only';
import type { Course, Department } from '@/lib/api';
import { listCourses } from '@/lib/server/crs';

// Reads through the data access layer instead of calling the public API over HTTP.
export async function getCourses(department: Department | null, simulate?: string): Promise<Course[]> {
  return listCourses(department ? [department] : [], '', simulate);
}
