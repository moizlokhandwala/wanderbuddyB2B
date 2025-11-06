'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Message, DayItinerary, TravelPlan, Customer } from '../types'
import { mockChatService } from '../services/mockChatService'

interface UseChatOptions {
  isUserLoggedIn?: boolean;
  initialData?: {
    messages: Message[];
    itinerary: DayItinerary[];
  };
}

interface UseChatReturn {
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

export function useChat(options: UseChatOptions = {}): UseChatReturn {
  const { isUserLoggedIn = false, initialData } = options;
  
  // Core state
  const [sessionId] = useState(() => `session-${Date.now()}`)
  const [messages, setMessages] = useState<Message[]>(initialData?.messages || []);
  const [dayItineraries, setDayItineraries] = useState<DayItinerary[]>(initialData?.itinerary || []);
  const [currentTravelPlan, setCurrentTravelPlan] = useState<TravelPlan | null>(null)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [isTyping, setIsTyping] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)
  
  // Refs for preventing duplicates
  const sentMessageIds = useRef<Set<string>>(new Set())
  
  // Initialize session and load messages on mount
  useEffect(() => {
        if (isInitialized) return; // Prevent duplicate initialization

    if (initialData) {
      setMessages(initialData.messages || []);
      setDayItineraries(initialData.itinerary || []);
      setIsInitialized(true);
      return;
    }
    
    const initializeSession = () => {
      // Only load from localStorage if user is logged in
      if (isUserLoggedIn) {
        const savedMessages = localStorage.getItem('wanderbuddy-messages')
        const savedItineraries = localStorage.getItem('wanderbuddy-itineraries')
        
        if (savedMessages) {
          try {
            const parsedMessages = JSON.parse(savedMessages)
            setMessages(parsedMessages)
            setIsInitialized(true)
            return
          } catch (error) {
            console.error('Failed to load saved messages:', error)
          }
        }
        
        if (savedItineraries) {
          try {
            const parsedItineraries = JSON.parse(savedItineraries)
            setDayItineraries(parsedItineraries)
          } catch (error) {
            console.error('Failed to load saved itineraries:', error)
          }
        }
        
        localStorage.setItem('wanderbuddy-session-id', sessionId)
      }
      
      // Initialize with welcome message from service (for both logged in and guest users)
      if (!isUserLoggedIn || !localStorage.getItem('wanderbuddy-messages')) {
        const session = mockChatService.createSession(sessionId)
        setMessages(session.messages)
      }
      
      setIsInitialized(true)
    }
    
    initializeSession()
  }, [sessionId, isUserLoggedIn, isInitialized])

  // Save messages and itineraries to localStorage only if user is logged in
  useEffect(() => {
    if (isUserLoggedIn && messages.length > 0) {
      localStorage.setItem('wanderbuddy-messages', JSON.stringify(messages))
    }
  }, [messages, isUserLoggedIn])
  
  useEffect(() => {
    if (isUserLoggedIn && dayItineraries.length > 0) {
      localStorage.setItem('wanderbuddy-itineraries', JSON.stringify(dayItineraries))
    }
  }, [dayItineraries, isUserLoggedIn])

  // Send message function
  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isSending) return

    const messageText = text.trim()
    const messageId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    
    // Prevent duplicate messages
    if (sentMessageIds.current.has(messageId)) return
    sentMessageIds.current.add(messageId)
    
    setIsSending(true)

    const userMessage: Message = {
      id: messageId,
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
      status: 'sending'
    }

    setMessages(prev => {
      // Double-check for duplicates in state
      if (prev.some(msg => msg.id === messageId)) return prev
      return [...prev, userMessage]
    })
    
    // Save user message to service
    mockChatService.saveMessage(sessionId, userMessage)
    
    // Update message status to sent
    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === userMessage.id ? { ...msg, status: 'sent' } : msg
      ))
      mockChatService.updateMessageStatus(sessionId, userMessage.id, 'sent')
    }, 500)
    
    setIsTyping(true)
    setIsSending(false)

    try {
      console.log('🚀 Sending message to service:', messageText)
      const response = await mockChatService.generateResponse({
        text: messageText,
        sessionId
      })
      console.log('📨 Service response:', response)
      
      if (response.success && response.data) {
        const { message: aiMessage, travelPlan } = response.data
        
        setMessages(prev => [...prev, aiMessage])
        setIsTyping(false)
        
        // Update travel plan if provided
        if (travelPlan) {
          console.log('📋 Updating UI with travel plan:', travelPlan)
          setCurrentTravelPlan(travelPlan)
          setDayItineraries(travelPlan.dayItineraries)
        } else {
          console.log('❌ No travel plan received from service')
        }
        
        // Mark user message as read
        setMessages(prev => prev.map(msg => 
          msg.sender === 'user' && msg.status === 'sent' ? { ...msg, status: 'read' } : msg
        ))
        mockChatService.updateMessageStatus(sessionId, userMessage.id, 'read')
      } else {
        // Handle error
        const errorMessage: Message = {
          id: `ai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          text: 'Sorry, I encountered an error. Please try again.',
          sender: 'ai',
          timestamp: new Date()
        }
        setMessages(prev => [...prev, errorMessage])
        setIsTyping(false)
      }
    } catch (error) {
      console.error('Error sending message:', error)
      setIsTyping(false)
    }
  }, [isSending, sessionId, isUserLoggedIn])

  // Update message status
  const updateMessageStatus = useCallback((messageId: string, status: Message['status']) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, status } : msg
    ))
    mockChatService.updateMessageStatus(sessionId, messageId, status)
  }, [sessionId])

  // Edit message
  const editMessage = useCallback((messageId: string, newText: string) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, text: newText, isEdited: true } : msg
    ))
  }, [])

  // Delete message
  const deleteMessage = useCallback((messageId: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId))
  }, [])

  // Add reaction
  const addReaction = useCallback((messageId: string, reaction: string) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId) {
        const reactions = msg.reactions || {};
        const reactionKey = reaction;
        const currentUsers = reactions[reactionKey] || [];
        if (!currentUsers.includes('user')) {
          return { 
            ...msg, 
            reactions: { 
              ...reactions, 
              [reactionKey]: [...currentUsers, 'user'] 
            } 
          };
        }
      }
      return msg;
    }));
  }, []);

  // Remove reaction
  const removeReaction = useCallback((messageId: string, reaction: string) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId && msg.reactions) {
        const reactions = { ...msg.reactions };
        const reactionKey = reaction;
        if (reactions[reactionKey]) {
          reactions[reactionKey] = reactions[reactionKey].filter((user: string) => user !== 'user');
          if (reactions[reactionKey].length === 0) {
            delete reactions[reactionKey];
          }
        }
        return { ...msg, reactions };
      }
      return msg;
    }));
  }, []);

  // Clear messages
  const clearMessages = useCallback(() => {
    setMessages([]);
    setDayItineraries([]);
    setCurrentTravelPlan(null);
    if (isUserLoggedIn) {
      localStorage.removeItem('wanderbuddy-messages');
      localStorage.removeItem('wanderbuddy-itineraries');
    }
  }, [isUserLoggedIn]);

  // Update day itineraries
  const updateDayItineraries = useCallback((itineraries: DayItinerary[]) => {
    setDayItineraries(itineraries)
  }, [])

  // Get contextual suggestions
  const getContextualSuggestions = useCallback((): string[] => {
    if (messages.length === 0) {
      // Initial suggestions based on whether customer is selected
      if (selectedCustomer) {
        const prefs = selectedCustomer.preferences.join(', ').toLowerCase()
        return [
          `Plan a ${prefs} trip for ${selectedCustomer.name}`,
          `Create a weekend getaway for ${selectedCustomer.name}`,
          `Design a ${selectedCustomer.preferences[0]?.toLowerCase()} vacation`,
          'What does this customer usually like?'
        ]
      }
      
      // General agent-focused suggestions
      return [
        'Plan a 7-day honeymoon in Santorini for $8000',
        'Create a business trip to Tokyo for 3 days',
        'Design a family vacation in Costa Rica for 10 days',
        'Build a luxury wine tour in Tuscany'
      ]
    }
    
    const lastMessage = messages[messages.length - 1]
    if (lastMessage.sender === 'user') return []
    
    // Generate suggestions based on last AI message and customer context
    if (lastMessage.text.toLowerCase().includes('itinerary')) {
      const customerSuggestions = selectedCustomer ? [
        `Adjust for ${selectedCustomer.name}'s preferences`,
        'Check if this fits their budget'
      ] : []
      
      return [
        'Add another day to the trip',
        'Change to mid-range hotels',
        'Include more cultural activities',
        ...customerSuggestions
      ]
    }
    
    if (lastMessage.text.toLowerCase().includes('destination')) {
      return [
        'Add local food experiences',
        'Include airport transfers',
        'What about travel insurance?',
        'Show vendor recommendations'
      ]
    }
    
    return [
      'Modify this itinerary',
      'Create a similar trip',
      'Export for client review',
      'Add to my agency catalog'
    ]
  }, [messages, selectedCustomer])

  return {
    // State
    messages,
    dayItineraries,
    currentTravelPlan,
    selectedCustomer,
    isTyping,
    isSending,
    isInitialized,
    sessionId,
    
    // Actions
    sendMessage,
    updateMessageStatus,
    editMessage,
    deleteMessage,
    addReaction,
    removeReaction,
    clearMessages,
    
    // Customer actions
    setSelectedCustomer,
    
    // Itinerary actions
    updateDayItineraries,
    
    // Utility
    getContextualSuggestions
  }
}
