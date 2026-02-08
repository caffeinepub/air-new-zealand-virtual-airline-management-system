import { useParams } from '@tanstack/react-router';
import { useGetFlight } from '../../hooks/useQueries';
import LoadingState from '../../components/common/LoadingState';
import ErrorState from '../../components/common/ErrorState';
import BookFlightCard from '../../components/bookings/BookFlightCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plane, MapPin, Calendar, Users } from 'lucide-react';

export default function FlightDetailsPage() {
  const { flightNumber } = useParams({ from: '/passenger/flights/$flightNumber' });
  const { data: flightData, isLoading, error, refetch } = useGetFlight(flightNumber);

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message="Failed to load flight details" onRetry={() => refetch()} />;
  if (!flightData) return <ErrorState message="Flight not found" />;

  const departureDate = new Date(Number(flightData.departureTime) / 1000000);
  const arrivalDate = new Date(Number(flightData.arrivalTime) / 1000000);
  const bookedSeats = flightData.bookings.length;
  const availableSeats = Number(flightData.capacity) - bookedSeats;
  const isAvailable = flightData.status === 'scheduled' && availableSeats > 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Flight Details</h2>
        <p className="text-muted-foreground">Review flight information and book your seat</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Plane className="h-6 w-6" />
                    {flightData.flightNumber}
                  </CardTitle>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{flightData.origin} → {flightData.destination}</span>
                  </div>
                </div>
                <Badge variant={flightData.status === 'scheduled' ? 'default' : 'secondary'}>
                  {flightData.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Departure</span>
                  </div>
                  <p className="text-lg font-semibold">{departureDate.toLocaleString()}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Arrival</span>
                  </div>
                  <p className="text-lg font-semibold">{arrivalDate.toLocaleString()}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>Seat Availability</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-accent rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-primary h-full transition-all"
                      style={{ width: `${(bookedSeats / Number(flightData.capacity)) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium">
                    {availableSeats} / {Number(flightData.capacity)} available
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <BookFlightCard
            flightNumber={flightNumber}
            availableSeats={availableSeats}
            isFlightAvailable={isAvailable}
          />
        </div>
      </div>
    </div>
  );
}
