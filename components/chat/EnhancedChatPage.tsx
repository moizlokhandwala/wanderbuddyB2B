'use client';

import { useState } from 'react';
import { ArrowLeft, MoreVertical, Star, Archive, Trash2, Copy, Download } from 'lucide-react';
import ChatHistoryLayout from './ChatHistoryLayout';
import ChatInterface from '../ChatInterface';

interface EnhancedChatPageProps {
  onBack?: () => void;
}

export default function EnhancedChatPage({ onBack }: EnhancedChatPageProps) {
  const [currentSessionId, setCurrentSessionId] = useState<string>('1');
  const [showSessionMenu, setShowSessionMenu] = useState(false);

  const handleSessionSelect = (sessionId: string) => {
    setCurrentSessionId(sessionId);
    // Here you would load the chat history for this session
    console.log('Loading session:', sessionId);
  };

  const handleNewChat = () => {
    // Create a new chat session
    const newSessionId = Date.now().toString();
    setCurrentSessionId(newSessionId);
    console.log('Creating new chat session:', newSessionId);
  };

  const getCurrentSessionInfo = () => {
    // Mock data - replace with actual session data
    const sessions = {
      '1': {
        title: 'Corporate Retreat Planning',
        customer: 'Acme Corp - John Smith',
        destination: 'Miami Beach, FL',
        status: 'planning' as const
      }
    };
    return sessions[currentSessionId as keyof typeof sessions] || {
      title: 'New Trip Planning',
      customer: null,
      destination: null,
      status: 'planning' as const
    };
  };

  const sessionInfo = getCurrentSessionInfo();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-blue-100 text-blue-800';
      case 'quoted': return 'bg-yellow-100 text-yellow-800';
      case 'booked': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <ChatHistoryLayout
      currentSessionId={currentSessionId}
      onSessionSelect={handleSessionSelect}
      onNewChat={handleNewChat}
    >
      <div className="flex flex-col h-full">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {onBack && (
                <button
                  onClick={onBack}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600" />
                </button>
              )}
              
              <div>
                <div className="flex items-center space-x-3">
                  <h1 className="text-lg font-semibold text-gray-900">
                    {sessionInfo.title}
                  </h1>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(sessionInfo.status)}`}>
                    {sessionInfo.status}
                  </span>
                </div>
                
                {sessionInfo.customer && (
                  <p className="text-sm text-gray-600 mt-1">
                    {sessionInfo.customer}
                    {sessionInfo.destination && (
                      <span className="mx-2">•</span>
                    )}
                    {sessionInfo.destination}
                  </p>
                )}
              </div>
            </div>

            {/* Session Actions */}
            <div className="relative">
              <button
                onClick={() => setShowSessionMenu(!showSessionMenu)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <MoreVertical className="h-5 w-5 text-gray-600" />
              </button>

              {showSessionMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  <div className="py-1">
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2">
                      <Star className="h-4 w-4" />
                      <span>Star Conversation</span>
                    </button>
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2">
                      <Copy className="h-4 w-4" />
                      <span>Copy Chat Link</span>
                    </button>
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2">
                      <Download className="h-4 w-4" />
                      <span>Export Chat</span>
                    </button>
                    <div className="border-t border-gray-100 my-1"></div>
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2">
                      <Archive className="h-4 w-4" />
                      <span>Archive</span>
                    </button>
                    <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2">
                      <Trash2 className="h-4 w-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="flex-1 relative">
          <ChatInterface 
            onBack={() => {}} // No back action needed in this context
          />
        </div>
      </div>

      {/* Click outside to close menu */}
      {showSessionMenu && (
        <div 
          className="fixed inset-0 z-5" 
          onClick={() => setShowSessionMenu(false)}
        />
      )}
    </ChatHistoryLayout>
  );
}