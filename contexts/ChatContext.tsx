'use client'

import React, { createContext, useContext, ReactNode, useMemo } from 'react'
import { useChat } from '../hooks/useChat'
import { Message, DayItinerary, TravelPlan, Customer } from '../types'

interface ChatContextType {
  // State
  messages: Message[]
  dayItineraries: DayItinerary[]
  currentTravelPlan: TravelPlan | null
  selectedCustomer: Customer | null
  isTyping: boolean
  isSending: boolean
  isInitialized: boolean
  sessionId: string
  
  // Actions
  sendMessage: (text: string) => Promise<void>
  updateMessageStatus: (messageId: string, status: Message['status']) => void
  editMessage: (messageId: string, newText: string) => void
  deleteMessage: (messageId: string) => void
  addReaction: (messageId: string, reaction: string) => void
  removeReaction: (messageId: string, reaction: string) => void
  clearMessages: () => void
  
  // Customer actions
  setSelectedCustomer: (customer: Customer | null) => void
  
  // Itinerary actions
  updateDayItineraries: (itineraries: DayItinerary[]) => void
  
  // Utility
  getContextualSuggestions: () => string[]
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

interface ChatProviderProps {
  children: ReactNode;
  isUserLoggedIn?: boolean;
  initialData?: {
    messages: Message[];
    itinerary: DayItinerary[];
  };
}

export function ChatProvider({ children, isUserLoggedIn = false, initialData }: ChatProviderProps) {
  const chatHook = useChat({ isUserLoggedIn, initialData });

  const value = useMemo(() => chatHook, [
    chatHook.messages,
    chatHook.dayItineraries,
    chatHook.currentTravelPlan,
    chatHook.selectedCustomer,
    chatHook.isTyping,
    chatHook.isSending,
    chatHook.isInitialized,
    chatHook.sessionId
  ]);

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  )
}

export function useChatContext(): ChatContextType {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error('useChatContext must be used within a ChatProvider')
  }
  return context
}

// Export the context for advanced use cases
export { ChatContext }
