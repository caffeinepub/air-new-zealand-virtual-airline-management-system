import { ReactNode } from 'react';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import BrandHeader from './BrandHeader';
import RoleNav from './RoleNav';
import PointsBalanceBadge from '../points/PointsBalanceBadge';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { profile, isAdmin } = useCurrentUser();

  return (
    <div className="min-h-screen bg-background">
      <BrandHeader />
      <div className="flex">
        <RoleNav />
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {profile && (
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Welcome, {profile.name}</h1>
                  <p className="text-sm text-muted-foreground">{isAdmin ? 'Staff Dashboard' : 'Passenger Portal'}</p>
                </div>
                <PointsBalanceBadge />
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
