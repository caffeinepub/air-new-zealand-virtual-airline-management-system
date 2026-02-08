import { useCurrentUser } from '../../hooks/useCurrentUser';
import { Badge } from '@/components/ui/badge';
import { Coins } from 'lucide-react';

export default function PointsBalanceBadge() {
  const { profile } = useCurrentUser();

  if (!profile) return null;

  return (
    <Badge variant="outline" className="gap-2 px-4 py-2 text-base">
      <Coins className="h-5 w-5 text-yellow-500" />
      <span className="font-semibold">{Number(profile.points).toLocaleString()}</span>
      <span className="text-muted-foreground">points</span>
    </Badge>
  );
}
