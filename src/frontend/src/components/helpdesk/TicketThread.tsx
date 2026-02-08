import { Reply } from '../../backend';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';

interface TicketThreadProps {
  replies: Reply[];
}

export default function TicketThread({ replies }: TicketThreadProps) {
  const { identity } = useCurrentUser();

  if (replies.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No replies yet
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {replies.map((reply, index) => {
        const isOwnReply = identity?.getPrincipal().toString() === reply.author.toString();
        const timestamp = new Date(Number(reply.timestamp) / 1000000);

        return (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <Avatar>
                  <AvatarFallback>{isOwnReply ? 'You' : 'Staff'}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant={isOwnReply ? 'secondary' : 'default'}>
                      {isOwnReply ? 'You' : 'Staff'}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {formatDistanceToNow(timestamp, { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-sm whitespace-pre-wrap">{reply.message}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
