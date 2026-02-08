import { useState } from 'react';
import { useGetAllFlights, useCreateFlight } from '../../hooks/useQueries';
import FlightForm from '../../components/flights/FlightForm';
import LoadingState from '../../components/common/LoadingState';
import ErrorState from '../../components/common/ErrorState';
import EmptyState from '../../components/common/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Plane } from 'lucide-react';

export default function FlightsManagePage() {
  const { data: flights, isLoading, error, refetch } = useGetAllFlights();
  const createFlight = useCreateFlight();
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCreateFlight = async (flightData: any) => {
    await createFlight.mutateAsync(flightData);
    setDialogOpen(false);
  };

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message="Failed to load flights" onRetry={() => refetch()} />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Manage Flights</h2>
          <p className="text-muted-foreground">Create and manage flight schedules</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create Flight
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Flight</DialogTitle>
            </DialogHeader>
            <FlightForm onSubmit={handleCreateFlight} isLoading={createFlight.isPending} />
          </DialogContent>
        </Dialog>
      </div>

      {flights && flights.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {flights.map((flight) => {
            const departureDate = new Date(Number(flight.departureTime) / 1000000);
            const arrivalDate = new Date(Number(flight.arrivalTime) / 1000000);

            return (
              <Card key={flight.flightNumber}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Plane className="h-5 w-5" />
                        {flight.flightNumber}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {flight.origin} → {flight.destination}
                      </p>
                    </div>
                    <Badge variant={flight.status === 'scheduled' ? 'default' : 'secondary'}>
                      {flight.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Departure</p>
                      <p className="font-medium">{departureDate.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Arrival</p>
                      <p className="font-medium">{arrivalDate.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Capacity</p>
                      <p className="font-medium">{Number(flight.capacity)} seats</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<Plane className="h-16 w-16" />}
          title="No flights created"
          description="Create your first flight to get started"
          action={{
            label: 'Create Flight',
            onClick: () => setDialogOpen(true),
          }}
        />
      )}
    </div>
  );
}
