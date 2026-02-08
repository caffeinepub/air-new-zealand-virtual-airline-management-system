import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useGetUserTickets, useCreateTicket } from '../../hooks/useQueries';
import TicketForm from '../../components/helpdesk/TicketForm';
import LoadingState from '../../components/common/LoadingState';
import ErrorState from '../../components/common/ErrorState';
import EmptyState from '../../components/common/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { HelpCircle, Plus } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function HelpdeskMyTicketsPage() {
  const { data: tickets, isLoading, error, refetch } = useGetUserTickets();
  const createTicket = useCreateTicket();
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCreateTicket = async (data: any) => {
    await createTicket.mutateAsync(data);
    setDialogOpen(false);
  };

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message="Failed to load tickets" onRetry={() => refetch()} />;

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
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Help Desk</h2>
          <p className="text-muted-foreground">Get support for your queries</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Ticket
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Support Ticket</DialogTitle>
            </DialogHeader>
            <TicketForm onSubmit={handleCreateTicket} isLoading={createTicket.isPending} />
          </DialogContent>
        </Dialog>
      </div>

      {tickets && tickets.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {tickets.map((ticket) => {
            const timestamp = new Date(Number(ticket.timestamp) / 1000000);

            return (
              <Link key={Number(ticket.id)} to={`/passenger/helpdesk/${ticket.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 flex-1">
                        <CardTitle className="text-lg">{ticket.subject}</CardTitle>
                        <p className="text-sm text-muted-foreground line-clamp-2">{ticket.description}</p>
                      </div>
                      <Badge variant={getStatusVariant(ticket.status)}>{ticket.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="capitalize">{ticket.category}</span>
                      <span>{formatDistanceToNow(timestamp, { addSuffix: true })}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<HelpCircle className="h-16 w-16" />}
          title="No support tickets"
          description="Create a ticket if you need assistance"
          action={{
            label: 'Create Ticket',
            onClick: () => setDialogOpen(true),
          }}
        />
      )}
    </div>
  );
}
