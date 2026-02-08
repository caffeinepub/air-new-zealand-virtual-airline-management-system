import { Flight } from '../../backend';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plane, Calendar, MapPin } from 'lucide-react';
import { Link } from '@tanstack/react-router';

interface FlightCardProps {
  flight: Flight;
  showActions?: boolean;
}

export default function FlightCard({ flight, showActions = true }: FlightCardProps) {
  const departureDate = new Date(Number(flight.departureTime) / 1000000);
  const arrivalDate = new Date(Number(flight.arrivalTime) / 1000000);

  const getStatusColor = (status: Flight['status']) => {
    switch (status) {
      case 'scheduled':
        return 'default';
      case 'inProgress':
        return 'secondary';
      case 'completed':
        return 'outline';
      case 'cancelled':
        return 'destructive';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status: Flight['status']) => {
    switch (status) {
      case 'scheduled':
        return 'Scheduled';
      case 'inProgress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <Plane className="h-5 w-5" />
              {flight.flightNumber}
            </CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{flight.origin} → {flight.destination}</span>
            </div>
          </div>
          <Badge variant={getStatusColor(flight.status)}>{getStatusLabel(flight.status)}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Departure</p>
            <p className="font-medium">{departureDate.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Arrival</p>
            <p className="font-medium">{arrivalDate.toLocaleString()}</p>
          </div>
        </div>
        <div className="text-sm">
          <p className="text-muted-foreground">Capacity</p>
          <p className="font-medium">{Number(flight.capacity)} seats</p>
        </div>
        {showActions && flight.status === 'scheduled' && (
          <Link to={`/passenger/flights/${flight.flightNumber}`}>
            <Button className="w-full">View Details & Book</Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
