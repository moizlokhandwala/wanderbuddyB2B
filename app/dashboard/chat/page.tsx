'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import TripPlanningLayout from '@/components/chat/TripPlanningLayout';
import { ChatProvider } from '@/contexts/ChatContext';
import ErrorBoundary from '@/components/ui/ErrorBoundary';

export default function TripPlanningPage() {
  const { agent, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated || !agent) {
    return null;
  }

  return (
    <ErrorBoundary>
      <ChatProvider isUserLoggedIn={true}>
        <div className="h-screen">
          <TripPlanningLayout onBack={() => router.push('/dashboard')} />
        </div>
      </ChatProvider>
    </ErrorBoundary>
  );
}