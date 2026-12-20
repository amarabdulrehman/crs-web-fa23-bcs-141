'use client'; // error boundaries are React class-based boundaries on the client, and need reset()
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { Button, buttonVariants } from "@/components/ui/button";

export default function CoursesError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-3 rounded-lg border border-destructive/40 p-6">
      <div className="flex items-center gap-2 text-destructive">
        <AlertTriangle aria-hidden className="size-5" />
        <h1 className="text-lg font-semibold">Could not load the course catalogue</h1>
      </div>
      <p className="text-sm text-muted-foreground">The CRS API did not answer correctly. {error.digest ? `Reference: ${error.digest}` : ''}</p>
      <div className="flex gap-2">
        <Button onClick={reset}>Try again</Button>
        <Link href="/courses" className={buttonVariants({ variant: "outline" })}>Back to all courses</Link>
      </div>
    </div>
  );
}
