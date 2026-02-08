import { useState } from 'react';
import { Flight, FlightStatus } from '../../backend';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface FlightFormProps {
  onSubmit: (flight: Flight) => void;
  isLoading?: boolean;
  initialData?: Partial<Flight>;
}

export default function FlightForm({ onSubmit, isLoading, initialData }: FlightFormProps) {
  const [formData, setFormData] = useState<Partial<Flight>>({
    flightNumber: initialData?.flightNumber || '',
    origin: initialData?.origin || '',
    destination: initialData?.destination || '',
    departureTime: initialData?.departureTime || BigInt(Date.now() * 1000000),
    arrivalTime: initialData?.arrivalTime || BigInt(Date.now() * 1000000),
    capacity: initialData?.capacity || BigInt(180),
    briefing: initialData?.briefing || '',
    status: initialData?.status || FlightStatus.scheduled,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.flightNumber && formData.origin && formData.destination) {
      onSubmit(formData as Flight);
    }
  };

  const handleDateTimeChange = (field: 'departureTime' | 'arrivalTime', value: string) => {
    const date = new Date(value);
    setFormData({ ...formData, [field]: BigInt(date.getTime() * 1000000) });
  };

  const getDateTimeValue = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toISOString().slice(0, 16);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="flightNumber">Flight Number *</Label>
          <Input
            id="flightNumber"
            value={formData.flightNumber}
            onChange={(e) => setFormData({ ...formData, flightNumber: e.target.value })}
            placeholder="NZ001"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="capacity">Capacity *</Label>
          <Input
            id="capacity"
            type="number"
            value={Number(formData.capacity)}
            onChange={(e) => setFormData({ ...formData, capacity: BigInt(e.target.value) })}
            min="1"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="origin">Origin *</Label>
          <Input
            id="origin"
            value={formData.origin}
            onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
            placeholder="Auckland (AKL)"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="destination">Destination *</Label>
          <Input
            id="destination"
            value={formData.destination}
            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            placeholder="Los Angeles (LAX)"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="departureTime">Departure Time *</Label>
          <Input
            id="departureTime"
            type="datetime-local"
            value={getDateTimeValue(formData.departureTime!)}
            onChange={(e) => handleDateTimeChange('departureTime', e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="arrivalTime">Arrival Time *</Label>
          <Input
            id="arrivalTime"
            type="datetime-local"
            value={getDateTimeValue(formData.arrivalTime!)}
            onChange={(e) => handleDateTimeChange('arrivalTime', e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select
          value={formData.status}
          onValueChange={(value) => setFormData({ ...formData, status: value as FlightStatus })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={FlightStatus.scheduled}>Scheduled</SelectItem>
            <SelectItem value={FlightStatus.inProgress}>In Progress</SelectItem>
            <SelectItem value={FlightStatus.completed}>Completed</SelectItem>
            <SelectItem value={FlightStatus.cancelled}>Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="briefing">Flight Briefing</Label>
        <Textarea
          id="briefing"
          value={formData.briefing}
          onChange={(e) => setFormData({ ...formData, briefing: e.target.value })}
          placeholder="Enter flight plan and briefing details for crew..."
          rows={6}
        />
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'Creating Flight...' : 'Create Flight'}
      </Button>
    </form>
  );
}
