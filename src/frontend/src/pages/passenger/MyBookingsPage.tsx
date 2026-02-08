import { useGetPassengerBookings, useGetAllFlights } from '../../hooks/useQueries';
import LoadingState from '../../components/common/LoadingState';
import ErrorState from '../../components/common/ErrorState';
import EmptyState from '../../components/common/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Plane, Calendar } from 'lucide-react';

export default function MyBookingsPage() {
  const { data: bookings, isLoading: bookingsLoading, error: bookingsError, refetch } = useGetPassengerBookings();
  const { data: flights } = useGetAllFlights();

  if (bookingsLoading) return <LoadingState />;
  if (bookingsError) return <ErrorState message="Failed to load bookings" onRetry={() => refetch()} />;

  const getFlightDetails = (flightNumber: string) => {
    return flights?.find((f) => f.flightNumber === flightNumber);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">My Bookings</h2>
        <p className="text-muted-foreground">View and manage your flight reservations</p>
      </div>

      {bookings && bookings.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {bookings.map((booking) => {
            const flight = getFlightDetails(booking.flight);
            const bookingDate = new Date(Number(booking.bookingTime) / 1000000);

            return (
              <Card key={Number(booking.id)}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Plane className="h-5 w-5" />
                        {booking.flight}
                      </CardTitle>
                      {flight && (
                        <p className="text-sm text-muted-foreground">
                          {flight.origin} → {flight.destination}
                        </p>
                      )}
                    </div>
                    <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                      {booking.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Booked on {bookingDate.toLocaleDateString()}</span>
                  </div>
                  {flight && (
                    <div className="mt-4 p-4 bg-accent rounded-lg">
                      <p className="text-sm font-medium mb-2">Flight Details</p>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Departure:</span>
                          <p className="font-medium">
                            {new Date(Number(flight.departureTime) / 1000000).toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Arrival:</span>
                          <p className="font-medium">
                            {new Date(Number(flight.arrivalTime) / 1000000).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<CreditCard className="h-16 w-16" />}
          title="No bookings yet"
          description="Book your first flight to see it here"
        />
      )}
    </div>
  );
}
