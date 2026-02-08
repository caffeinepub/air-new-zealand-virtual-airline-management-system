import { Link } from '@tanstack/react-router';
import { useGetTopEarners } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, CreditCard, HelpCircle, Users, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function StaffDashboard() {
  const { data: topEarners } = useGetTopEarners();

  return (
    <div className="space-y-8">
      <div
        className="relative h-48 rounded-lg overflow-hidden bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center"
        style={{
          backgroundImage: 'url(/assets/generated/dashboard-hero.dim_1600x600.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white">
          <h2 className="text-3xl font-bold mb-2">Staff Dashboard</h2>
          <p className="text-lg">Manage your virtual airline operations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle>Manage Flights</CardTitle>
                <CardDescription>Create and manage flights</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Link to="/staff/flights">
              <Button className="w-full">Manage Flights</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <CreditCard className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle>Manage Points</CardTitle>
                <CardDescription>Award and adjust points</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Link to="/staff/points">
              <Button variant="outline" className="w-full">Manage Points</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <HelpCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle>Help Desk</CardTitle>
                <CardDescription>Manage support tickets</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Link to="/staff/helpdesk">
              <Button variant="outline" className="w-full">View Tickets</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {topEarners && topEarners.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              <CardTitle>Top Points Earners</CardTitle>
            </div>
            <CardDescription>Passengers with the most points</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topEarners.slice(0, 5).map((user, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">{index + 1}</Badge>
                    <span className="font-medium">{user.name}</span>
                  </div>
                  <span className="font-semibold">{Number(user.points).toLocaleString()} pts</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
