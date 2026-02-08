import { useState } from 'react';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { useBookFlight } from '../../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Coins, AlertCircle } from 'lucide-react';

interface BookFlightCardProps {
  flightNumber: string;
  availableSeats: number;
  isFlightAvailable: boolean;
}

const BOOKING_COST = 500;

export default function BookFlightCard({ flightNumber, availableSeats, isFlightAvailable }: BookFlightCardProps) {
  const { profile } = useCurrentUser();
  const bookFlight = useBookFlight();
  const [error, setError] = useState<string | null>(null);

  const currentPoints = Number(profile?.points || 0);
  const hasEnoughPoints = currentPoints >= BOOKING_COST;
  const canBook = isFlightAvailable && hasEnoughPoints && availableSeats > 0;

  const handleBook = async () => {
    setError(null);
    
    if (!canBook) {
      if (!hasEnoughPoints) {
        setError('Insufficient points. You need 500 points to book this flight.');
      } else if (availableSeats <= 0) {
        setError('This flight is fully booked.');
      } else {
        setError('This flight is not available for booking.');
      }
      return;
    }

    try {
      await bookFlight.mutateAsync(flightNumber);
    } catch (err: any) {
      setError(err.message || 'Failed to book flight. Please try again.');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Book This Flight</CardTitle>
        <CardDescription>Use your points to reserve a seat</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
          <div className="flex items-center gap-2">
            <Coins className="h-5 w-5 text-yellow-500" />
            <span className="font-medium">Booking Cost</span>
          </div>
          <span className="text-2xl font-bold">{BOOKING_COST}</span>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Your Points</span>
            <span className="font-medium">{currentPoints.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">After Booking</span>
            <span className="font-medium">{(currentPoints - BOOKING_COST).toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Available Seats</span>
            <span className="font-medium">{availableSeats}</span>
          </div>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Button
          onClick={handleBook}
          disabled={!canBook || bookFlight.isPending}
          className="w-full"
        >
          {bookFlight.isPending ? 'Booking...' : 'Book Flight'}
        </Button>

        {!hasEnoughPoints && (
          <p className="text-sm text-muted-foreground text-center">
            You need {BOOKING_COST - currentPoints} more points to book this flight.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
