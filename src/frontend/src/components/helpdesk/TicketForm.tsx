import { useState } from 'react';
import { Category } from '../../backend';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface TicketFormProps {
  onSubmit: (data: { category: Category; subject: string; description: string }) => void;
  isLoading?: boolean;
}

export default function TicketForm({ onSubmit, isLoading }: TicketFormProps) {
  const [category, setCategory] = useState<Category>(Category.other);
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subject.trim() && description.trim()) {
      onSubmit({ category, subject: subject.trim(), description: description.trim() });
      setSubject('');
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="category">Category *</Label>
        <Select value={category} onValueChange={(value) => setCategory(value as Category)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={Category.flight}>Flight</SelectItem>
            <SelectItem value={Category.account}>Account</SelectItem>
            <SelectItem value={Category.points}>Points</SelectItem>
            <SelectItem value={Category.other}>Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">Subject *</Label>
        <Input
          id="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Brief description of your issue"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Please provide detailed information about your issue..."
          rows={6}
          required
        />
      </div>

      <Button type="submit" disabled={isLoading || !subject.trim() || !description.trim()} className="w-full">
        {isLoading ? 'Creating Ticket...' : 'Create Ticket'}
      </Button>
    </form>
  );
}
