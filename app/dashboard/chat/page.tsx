'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAgent } from '@/contexts/AgentContext';
import ChatInterface from '@/components/ChatInterface';
import { ChatProvider } from '@/contexts/ChatContext';
import ErrorBoundary from '@/components/ui/ErrorBoundary';

export default function AgentChatPage() {
  const { user, isAuthenticated, isLoading } = useAgent();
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

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <ErrorBoundary>
      <ChatProvider isUserLoggedIn={true}>
        <ChatInterface onBack={() => router.push('/dashboard')} />
      </ChatProvider>
    </ErrorBoundary>
  );
}