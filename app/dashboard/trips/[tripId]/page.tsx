'use client';

import { useParams, useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { ChatProvider } from '@/contexts/ChatContext';
import ChatInterface from '@/components/ChatInterface';
import { Loader, AlertTriangle } from 'lucide-react';
import { Trip } from '@/types';

export default function TripDetailPage() {
  const router = useRouter();
  const params = useParams();
  const tripId = params.tripId as string;
  const { dashboardData, isLoading, error } = useUser();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="h-12 w-12 animate-spin text-primary-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen p-4">
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md flex items-center">
          <AlertTriangle className="h-6 w-6 text-red-500 mr-4" />
          <div>
            <p className="font-bold">Error</p>
            <p>Failed to load trip data: {error.message}</p>
          </div>
        </div>
      </div>
    );
  }

  const trip: Trip | undefined = dashboardData?.trips.find((t: Trip) => t.id === Number(tripId));

  if (!trip) {
    return (
        <div className="flex justify-center items-center h-screen p-4">
            <div className="text-center py-20 px-6 bg-white rounded-lg shadow-sm">
                <AlertTriangle className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-lg font-medium text-gray-900">Trip not found</h3>
                <p className="mt-1 text-sm text-gray-500">The trip you are looking for does not exist or you do not have permission to view it.</p>
            </div>
      </div>
    );
  }

  const handleBack = () => {
    router.push('/dashboard/trips');
  };

  return (
    <ChatProvider 
      isUserLoggedIn={!!dashboardData}
      initialData={{
        messages: trip.messages || [],
        itinerary: trip.itinerary || [],
      }}
    >
      <ChatInterface onBack={handleBack} />
    </ChatProvider>
  );
}
