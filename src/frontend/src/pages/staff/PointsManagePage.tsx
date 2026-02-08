import { useAddPoints, useSubtractPoints, useGetTopEarners } from '../../hooks/useQueries';
import PointsAdjustmentForm from '../../components/points/PointsAdjustmentForm';
import LoadingState from '../../components/common/LoadingState';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Coins, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function PointsManagePage() {
  const addPoints = useAddPoints();
  const subtractPoints = useSubtractPoints();
  const { data: topEarners, isLoading } = useGetTopEarners();

  const handlePointsAdjustment = async (data: any) => {
    if (data.type === 'add') {
      await addPoints.mutateAsync({
        userName: data.userName,
        points: data.points,
        reason: data.reason,
      });
    } else {
      await subtractPoints.mutateAsync({
        userName: data.userName,
        points: data.points,
        reason: data.reason,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Manage Points</h2>
        <p className="text-muted-foreground">Award or adjust passenger points</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Coins className="h-5 w-5" />
              <CardTitle>Points Adjustment</CardTitle>
            </div>
            <CardDescription>Add or subtract points for a passenger</CardDescription>
          </CardHeader>
          <CardContent>
            <PointsAdjustmentForm
              onSubmit={handlePointsAdjustment}
              isLoading={addPoints.isPending || subtractPoints.isPending}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              <CardTitle>Top Points Earners</CardTitle>
            </div>
            <CardDescription>Passengers with the most points</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <LoadingState />
            ) : topEarners && topEarners.length > 0 ? (
              <div className="space-y-3">
                {topEarners.slice(0, 10).map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">{index + 1}</Badge>
                      <span className="font-medium">{user.name}</span>
                    </div>
                    <span className="font-semibold">{Number(user.points).toLocaleString()} pts</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">No passengers yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
