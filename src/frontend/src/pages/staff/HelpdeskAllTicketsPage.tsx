import { Link } from '@tanstack/react-router';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { useQuery } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';
import LoadingState from '../../components/common/LoadingState';
import ErrorState from '../../components/common/ErrorState';
import EmptyState from '../../components/common/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HelpCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { Ticket } from '../../backend';

export default function HelpdeskAllTicketsPage() {
  const { actor, isFetching } = useActor();
  const { identity } = useCurrentUser();

  // Note: Backend doesn't have a "get all tickets" method, so we're showing user's own tickets
  // This is a backend gap that should be addressed
  const { data: tickets, isLoading, error, refetch } = useQuery<Ticket[]>({
    queryKey: ['allTickets'],
    queryFn: async () => {
      if (!actor || !identity) return [];
      return actor.getUserSupportTickets(identity.getPrincipal());
    },
    enabled: !!actor && !isFetching && !!identity,
  });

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
      <div>
        <h2 className="text-3xl font-bold mb-2">Help Desk</h2>
        <p className="text-muted-foreground">Manage support tickets</p>
      </div>

      {tickets && tickets.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {tickets.map((ticket) => {
            const timestamp = new Date(Number(ticket.timestamp) / 1000000);

            return (
              <Link key={Number(ticket.id)} to={`/staff/helpdesk/${ticket.id}`}>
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
          description="No tickets have been created yet"
        />
      )}
    </div>
  );
}
