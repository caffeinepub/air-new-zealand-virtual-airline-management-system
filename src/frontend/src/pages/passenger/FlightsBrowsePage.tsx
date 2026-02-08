import { useState } from 'react';
import { useGetAllFlights } from '../../hooks/useQueries';
import FlightCard from '../../components/flights/FlightCard';
import LoadingState from '../../components/common/LoadingState';
import ErrorState from '../../components/common/ErrorState';
import EmptyState from '../../components/common/EmptyState';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plane } from 'lucide-react';

export default function FlightsBrowsePage() {
  const { data: flights, isLoading, error, refetch } = useGetAllFlights();
  const [searchTerm, setSearchTerm] = useState('');

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message="Failed to load flights" onRetry={() => refetch()} />;

  const filteredFlights = flights?.filter((flight) => {
    if (!searchTerm) return flight.status === 'scheduled';
    
    const search = searchTerm.toLowerCase();
    const matchesSearch =
      flight.flightNumber.toLowerCase().includes(search) ||
      flight.origin.toLowerCase().includes(search) ||
      flight.destination.toLowerCase().includes(search);
    
    return matchesSearch && flight.status === 'scheduled';
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Browse Flights</h2>
        <p className="text-muted-foreground">Find and book your next journey</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="search">Search Flights</Label>
        <Input
          id="search"
          placeholder="Search by flight number, origin, or destination..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredFlights && filteredFlights.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFlights.map((flight) => (
            <FlightCard key={flight.flightNumber} flight={flight} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Plane className="h-16 w-16" />}
          title="No flights found"
          description={searchTerm ? "Try adjusting your search criteria" : "No scheduled flights available at the moment"}
        />
      )}
    </div>
  );
}
