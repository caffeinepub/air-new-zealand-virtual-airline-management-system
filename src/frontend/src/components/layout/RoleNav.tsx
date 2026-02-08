import { useCurrentUser } from '../../hooks/useCurrentUser';
import { Link, useLocation } from '@tanstack/react-router';
import { cn } from '@/lib/utils';
import { Plane, Calendar, CreditCard, HelpCircle, Users, Settings } from 'lucide-react';

export default function RoleNav() {
  const { isAdmin } = useCurrentUser();
  const location = useLocation();

  const passengerLinks = [
    { to: '/passenger', label: 'Dashboard', icon: Plane },
    { to: '/passenger/flights', label: 'Browse Flights', icon: Calendar },
    { to: '/passenger/bookings', label: 'My Bookings', icon: CreditCard },
    { to: '/passenger/helpdesk', label: 'Help Desk', icon: HelpCircle },
  ];

  const staffLinks = [
    { to: '/staff', label: 'Dashboard', icon: Plane },
    { to: '/staff/flights', label: 'Manage Flights', icon: Calendar },
    { to: '/staff/points', label: 'Manage Points', icon: CreditCard },
    { to: '/staff/helpdesk', label: 'Help Desk', icon: HelpCircle },
  ];

  const links = isAdmin ? staffLinks : passengerLinks;

  return (
    <nav className="w-64 border-r border-border bg-card p-4">
      <div className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.to || location.pathname.startsWith(link.to + '/');
          
          return (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
