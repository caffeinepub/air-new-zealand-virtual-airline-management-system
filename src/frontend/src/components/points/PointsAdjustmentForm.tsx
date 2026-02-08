import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface PointsAdjustmentFormProps {
  onSubmit: (data: { userName: string; points: number; reason: string; type: 'add' | 'subtract' }) => void;
  isLoading?: boolean;
}

export default function PointsAdjustmentForm({ onSubmit, isLoading }: PointsAdjustmentFormProps) {
  const [userName, setUserName] = useState('');
  const [points, setPoints] = useState('');
  const [reason, setReason] = useState('');
  const [type, setType] = useState<'add' | 'subtract'>('add');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pointsNum = parseInt(points);
    if (userName.trim() && pointsNum > 0 && reason.trim()) {
      onSubmit({
        userName: userName.trim(),
        points: pointsNum,
        reason: reason.trim(),
        type,
      });
      setUserName('');
      setPoints('');
      setReason('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="userName">User Name *</Label>
        <Input
          id="userName"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter user's full name"
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Action Type *</Label>
        <RadioGroup value={type} onValueChange={(value) => setType(value as 'add' | 'subtract')}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="add" id="add" />
            <Label htmlFor="add" className="font-normal cursor-pointer">Add Points</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="subtract" id="subtract" />
            <Label htmlFor="subtract" className="font-normal cursor-pointer">Subtract Points</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-2">
        <Label htmlFor="points">Points Amount *</Label>
        <Input
          id="points"
          type="number"
          value={points}
          onChange={(e) => setPoints(e.target.value)}
          placeholder="Enter amount"
          min="1"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="reason">Reason *</Label>
        <Textarea
          id="reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Provide a reason for this adjustment..."
          rows={4}
          required
        />
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'Processing...' : `${type === 'add' ? 'Add' : 'Subtract'} Points`}
      </Button>
    </form>
  );
}
