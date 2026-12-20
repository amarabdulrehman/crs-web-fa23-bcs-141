import { Badge } from '@/components/ui/badge';

// Server component: no interactivity, so no JavaScript is shipped for it.
export default function SeatsBadge({ capacity, enrolled }: { capacity: number; enrolled: number }) {
  const left = Math.max(0, capacity - enrolled);
  if (left === 0) return <Badge variant="destructive">Full</Badge>;
  if (left <= 5) return <Badge variant="secondary">{left} {left === 1 ? 'seat' : 'seats'} left</Badge>;
  return <Badge variant="outline">{left} seats left</Badge>;
}
