import { useParams } from '@tanstack/react-router';
import { useGetPassengerBookings, useGetAllFlights } from '../../hooks/useQueries';
import LoadingState from '../../components/common/LoadingState';
import ErrorState from '../../components/common/ErrorState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plane, Calendar, MapPin } from 'lucide-react';

export default function BookingDetailsPage() {
  const { bookingId } = useParams({ from: '/passenger/bookings/$bookingId' });
  const { data: bookings, isLoading: bookingsLoading, error } = useGetPassengerBookings();
  const { data: flights } = useGetAllFlights();

  if (bookingsLoading) return <LoadingState />;
  if (error) return <ErrorState message="Failed to load booking details" />;

  const booking = bookings?.find((b) => Number(b.id).toString() === bookingId);
  if (!booking) return <ErrorState message="Booking not found" />;

  const flight = flights?.find((f) => f.flightNumber === booking.flight);
  const bookingDate = new Date(Number(booking.bookingTime) / 1000000);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Booking Details</h2>
        <p className="text-muted-foreground">Booking #{bookingId}</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="flex items-center gap-2">
              <Plane className="h-5 w-5" />
              {booking.flight}
            </CardTitle>
            <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
              {booking.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Booking Date</p>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <p className="font-medium">{bookingDate.toLocaleString()}</p>
              </div>
            </div>

            {flight && (
              <>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Route</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <p className="font-medium">{flight.origin} → {flight.destination}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Departure</p>
                    <p className="font-medium">
                      {new Date(Number(flight.departureTime) / 1000000).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Arrival</p>
                    <p className="font-medium">
                      {new Date(Number(flight.arrivalTime) / 1000000).toLocaleString()}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
