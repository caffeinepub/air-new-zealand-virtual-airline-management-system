import { useState } from 'react';
import { useParams } from '@tanstack/react-router';
import { useGetUserTickets, useAddTicketReply } from '../../hooks/useQueries';
import TicketThread from '../../components/helpdesk/TicketThread';
import LoadingState from '../../components/common/LoadingState';
import ErrorState from '../../components/common/ErrorState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { formatDistanceToNow } from 'date-fns';

export default function HelpdeskTicketDetailsPage() {
  const { ticketId } = useParams({ from: '/passenger/helpdesk/$ticketId' });
  const { data: tickets, isLoading, error } = useGetUserTickets();
  const addReply = useAddTicketReply();
  const [replyMessage, setReplyMessage] = useState('');

  const ticket = tickets?.find((t) => Number(t.id).toString() === ticketId);

  const handleAddReply = async () => {
    if (replyMessage.trim()) {
      await addReply.mutateAsync({
        ticketId: Number(ticketId),
        message: replyMessage.trim(),
      });
      setReplyMessage('');
    }
  };

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message="Failed to load ticket details" />;
  if (!ticket) return <ErrorState message="Ticket not found" />;

  const timestamp = new Date(Number(ticket.timestamp) / 1000000);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'open':
        return 'default';
      case 'pending':
        return 'secondary';
      case 'closed':
        return 'outline';
      default:
        return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Ticket Details</h2>
        <p className="text-muted-foreground">Ticket #{ticketId}</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2 flex-1">
              <CardTitle>{ticket.subject}</CardTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Badge variant="outline" className="capitalize">{ticket.category}</Badge>
                <span>{formatDistanceToNow(timestamp, { addSuffix: true })}</span>
              </div>
            </div>
            <Badge variant={getStatusVariant(ticket.status)}>{ticket.status}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm whitespace-pre-wrap">{ticket.description}</p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Replies</h3>
        <TicketThread replies={ticket.replies} />
      </div>

      {ticket.status !== 'closed' && (
        <Card>
          <CardHeader>
            <CardTitle>Add Reply</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reply">Your Message</Label>
              <Textarea
                id="reply"
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                placeholder="Type your reply..."
                rows={4}
              />
            </div>
            <Button
              onClick={handleAddReply}
              disabled={!replyMessage.trim() || addReply.isPending}
            >
              {addReply.isPending ? 'Sending...' : 'Send Reply'}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
