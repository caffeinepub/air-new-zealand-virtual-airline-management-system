import { useEffect } from 'react';
import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet, useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useCurrentUser } from './hooks/useCurrentUser';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import LoginPage from './pages/LoginPage';
import PassengerDashboard from './pages/passenger/PassengerDashboard';
import FlightsBrowsePage from './pages/passenger/FlightsBrowsePage';
import FlightDetailsPage from './pages/passenger/FlightDetailsPage';
import MyBookingsPage from './pages/passenger/MyBookingsPage';
import BookingDetailsPage from './pages/passenger/BookingDetailsPage';
import HelpdeskMyTicketsPage from './pages/passenger/HelpdeskMyTicketsPage';
import HelpdeskTicketDetailsPage from './pages/passenger/HelpdeskTicketDetailsPage';
import StaffDashboard from './pages/staff/StaffDashboard';
import FlightsManagePage from './pages/staff/FlightsManagePage';
import PointsManagePage from './pages/staff/PointsManagePage';
import HelpdeskAllTicketsPage from './pages/staff/HelpdeskAllTicketsPage';
import AppLayout from './components/layout/AppLayout';
import ProfileSetupModal from './components/auth/ProfileSetupModal';
import LoadingState from './components/common/LoadingState';

function RootComponent() {
  const { identity, isInitializing } = useInternetIdentity();
  const { profile, isLoading: profileLoading, role } = useCurrentUser();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && profile === null;

  // Redirect to appropriate dashboard after login
  useEffect(() => {
    if (isAuthenticated && profile && !isInitializing && !profileLoading) {
      const currentPath = window.location.hash.replace('#', '') || '/';
      
      // Only redirect if on root or login page
      if (currentPath === '/' || currentPath === '/login') {
        if (role === 'admin') {
          navigate({ to: '/staff' });
        } else {
          navigate({ to: '/passenger' });
        }
      }
    }
  }, [isAuthenticated, profile, role, isInitializing, profileLoading, navigate]);

  if (isInitializing || (isAuthenticated && profileLoading)) {
    return <LoadingState />;
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <>
      <ProfileSetupModal open={showProfileSetup} />
      {!showProfileSetup && <Outlet />}
    </>
  );
}

const rootRoute = createRootRoute({
  component: RootComponent,
});

// Passenger routes
const passengerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/passenger',
  component: () => (
    <AppLayout>
      <Outlet />
    </AppLayout>
  ),
});

const passengerDashboardRoute = createRoute({
  getParentRoute: () => passengerRoute,
  path: '/',
  component: PassengerDashboard,
});

const flightsBrowseRoute = createRoute({
  getParentRoute: () => passengerRoute,
  path: '/flights',
  component: FlightsBrowsePage,
});

const flightDetailsRoute = createRoute({
  getParentRoute: () => passengerRoute,
  path: '/flights/$flightNumber',
  component: FlightDetailsPage,
});

const myBookingsRoute = createRoute({
  getParentRoute: () => passengerRoute,
  path: '/bookings',
  component: MyBookingsPage,
});

const bookingDetailsRoute = createRoute({
  getParentRoute: () => passengerRoute,
  path: '/bookings/$bookingId',
  component: BookingDetailsPage,
});

const helpdeskMyTicketsRoute = createRoute({
  getParentRoute: () => passengerRoute,
  path: '/helpdesk',
  component: HelpdeskMyTicketsPage,
});

const helpdeskTicketDetailsRoute = createRoute({
  getParentRoute: () => passengerRoute,
  path: '/helpdesk/$ticketId',
  component: HelpdeskTicketDetailsPage,
});

// Staff routes
const staffRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/staff',
  component: () => (
    <AppLayout>
      <Outlet />
    </AppLayout>
  ),
});

const staffDashboardRoute = createRoute({
  getParentRoute: () => staffRoute,
  path: '/',
  component: StaffDashboard,
});

const flightsManageRoute = createRoute({
  getParentRoute: () => staffRoute,
  path: '/flights',
  component: FlightsManagePage,
});

const pointsManageRoute = createRoute({
  getParentRoute: () => staffRoute,
  path: '/points',
  component: PointsManagePage,
});

const helpdeskAllTicketsRoute = createRoute({
  getParentRoute: () => staffRoute,
  path: '/helpdesk',
  component: HelpdeskAllTicketsPage,
});

const helpdeskStaffTicketDetailsRoute = createRoute({
  getParentRoute: () => staffRoute,
  path: '/helpdesk/$ticketId',
  component: HelpdeskTicketDetailsPage,
});

// Login route
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
});

// Index route component
function IndexRouteComponent() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/login' });
    }
  }, [identity, navigate]);

  return <LoadingState />;
}

// Index route
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: IndexRouteComponent,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  passengerRoute.addChildren([
    passengerDashboardRoute,
    flightsBrowseRoute,
    flightDetailsRoute,
    myBookingsRoute,
    bookingDetailsRoute,
    helpdeskMyTicketsRoute,
    helpdeskTicketDetailsRoute,
  ]),
  staffRoute.addChildren([
    staffDashboardRoute,
    flightsManageRoute,
    pointsManageRoute,
    helpdeskAllTicketsRoute,
    helpdeskStaffTicketDetailsRoute,
  ]),
]);

const router = createRouter({ routeTree });

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
