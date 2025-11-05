'use client';

import { useRouter } from 'next/navigation';
import ChatInterface from '@/components/ChatInterface';
import { ChatProvider } from '@/contexts/ChatContext';
import ErrorBoundary from '@/components/ui/ErrorBoundary';

export default function ChatPage() {
  const router = useRouter();

  return (
    <ErrorBoundary>
      <ChatProvider isUserLoggedIn={true}> {/* Assuming user is logged in when accessing this page */}
        <ChatInterface onBack={() => router.back()} />
      </ChatProvider>
    </ErrorBoundary>
  );
}
