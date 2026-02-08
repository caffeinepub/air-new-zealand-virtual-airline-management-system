import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plane, Calendar, CreditCard, HelpCircle } from 'lucide-react';

export default function PassengerDashboard() {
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
          <h2 className="text-3xl font-bold mb-2">Welcome Aboard</h2>
          <p className="text-lg">Your journey begins here</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle>Browse Flights</CardTitle>
                <CardDescription>Find and book your next flight</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Link to="/passenger/flights">
              <Button className="w-full">View Available Flights</Button>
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
                <CardTitle>My Bookings</CardTitle>
                <CardDescription>View your flight reservations</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Link to="/passenger/bookings">
              <Button variant="outline" className="w-full">View Bookings</Button>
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
                <CardDescription>Get support for your queries</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Link to="/passenger/helpdesk">
              <Button variant="outline" className="w-full">Contact Support</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Plane className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle>Flight Status</CardTitle>
                <CardDescription>Check real-time flight information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" disabled>
              Coming Soon
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
