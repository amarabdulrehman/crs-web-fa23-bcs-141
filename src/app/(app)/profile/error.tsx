'use client';
import { Button } from '@/components/ui/button';
export default function ProfileError({ reset }: { error: Error; reset: () => void }) {
  return <div role="alert" className="space-y-2"><p>Could not load your profile.</p><Button onClick={reset}>Try again</Button></div>;
}
