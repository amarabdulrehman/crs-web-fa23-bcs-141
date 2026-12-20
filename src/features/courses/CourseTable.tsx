import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Course } from '@/lib/api';
import SeatsBadge from './SeatsBadge';

export default function CourseTable({ courses, department }: { courses: Course[]; department: string | null }) {
  return (
    <Table>
      <TableCaption>
        {courses.length} {courses.length === 1 ? 'course' : 'courses'}{department ? ` in ${department}` : ' in all departments'}
      </TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Code</TableHead>
          <TableHead scope="col">Title</TableHead>
          <TableHead scope="col" className="hidden sm:table-cell">Dept.</TableHead>
          <TableHead scope="col" className="text-right">Credits</TableHead>
          <TableHead scope="col" className="hidden md:table-cell">Instructor</TableHead>
          <TableHead scope="col">Seats</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {courses.map(c => (
          <TableRow key={c.code}>
            <TableCell className="font-mono font-medium">{c.code}</TableCell>
            <TableCell className="whitespace-normal">{c.title}</TableCell>
            <TableCell className="hidden sm:table-cell">{c.department}</TableCell>
            <TableCell className="text-right">{c.creditHours}</TableCell>
            <TableCell className="hidden md:table-cell">{c.instructor}</TableCell>
            <TableCell><SeatsBadge capacity={c.capacity} enrolled={c.enrolled} /></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
