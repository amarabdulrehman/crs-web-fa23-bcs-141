import Link from 'next/link';
export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-md p-10 text-center">
      <h1 className="text-2xl font-semibold">404: nothing here</h1>
      <p className="mt-2 text-muted-foreground">The page you asked for does not exist.</p>
      <Link href="/courses" className="mt-4 inline-block underline underline-offset-4">Go to the course catalogue</Link>
    </main>
  );
}
