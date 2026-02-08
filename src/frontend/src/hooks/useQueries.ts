import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useCurrentUser } from './useCurrentUser';
import type { Flight, Booking, Ticket, Category, UserProfile } from '../backend';
import { Principal } from '@dfinity/principal';
import { toast } from 'sonner';

// Flights
export function useGetAllFlights() {
  const { actor, isFetching } = useActor();

  return useQuery<Flight[]>({
    queryKey: ['flights'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFlights();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetFlight(flightNumber: string) {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['flight', flightNumber],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getFlight(flightNumber);
    },
    enabled: !!actor && !isFetching && !!flightNumber,
  });
}

export function useCreateFlight() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (flightData: Flight) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createFlightData(flightData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flights'] });
      toast.success('Flight created successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create flight');
    },
  });
}

// Bookings
export function useGetPassengerBookings() {
  const { actor, isFetching } = useActor();
  const { identity } = useCurrentUser();

  return useQuery<Booking[]>({
    queryKey: ['bookings', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return [];
      return actor.getPassengerBookings(identity.getPrincipal());
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useBookFlight() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (flightNumber: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.bookFlight(flightNumber);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      queryClient.invalidateQueries({ queryKey: ['flights'] });
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      toast.success('Flight booked successfully!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to book flight');
    },
  });
}

// Points
export function useAddPoints() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userName, points, reason }: { userName: string; points: number; reason: string }) => {
      if (!actor) throw new Error('Actor not available');
      const userPrincipal = await actor.findUserPrincipal(userName);
      if (!userPrincipal) throw new Error('User not found');
      return actor.addPointsToUser(userPrincipal, BigInt(points), reason);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['topEarners'] });
      toast.success('Points added successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to add points');
    },
  });
}

export function useSubtractPoints() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userName, points, reason }: { userName: string; points: number; reason: string }) => {
      if (!actor) throw new Error('Actor not available');
      const userPrincipal = await actor.findUserPrincipal(userName);
      if (!userPrincipal) throw new Error('User not found');
      return actor.subtractPointsFromUser(userPrincipal, BigInt(points), reason);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['topEarners'] });
      toast.success('Points subtracted successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to subtract points');
    },
  });
}

export function useGetTopEarners() {
  const { actor, isFetching } = useActor();

  return useQuery<UserProfile[]>({
    queryKey: ['topEarners'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopEarnerPassengers();
    },
    enabled: !!actor && !isFetching,
  });
}

// Helpdesk
export function useGetUserTickets() {
  const { actor, isFetching } = useActor();
  const { identity } = useCurrentUser();

  return useQuery<Ticket[]>({
    queryKey: ['tickets', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return [];
      return actor.getUserSupportTickets(identity.getPrincipal());
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useCreateTicket() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ category, subject, description }: { category: Category; subject: string; description: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createSupportTicket(category, subject, description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      toast.success('Support ticket created');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create ticket');
    },
  });
}

export function useAddTicketReply() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ ticketId, message }: { ticketId: number; message: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addTicketReply(BigInt(ticketId), message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      toast.success('Reply added');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to add reply');
    },
  });
}
