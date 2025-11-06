'use client'

import { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import { useDebounce } from '../hooks/useDebounce'
import { motion } from 'framer-motion'
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import Send from 'lucide-react/dist/esm/icons/send';
import X from 'lucide-react/dist/esm/icons/x';
import Search from 'lucide-react/dist/esm/icons/search';
import Mic from 'lucide-react/dist/esm/icons/mic';
import MicOff from 'lucide-react/dist/esm/icons/mic-off';
import Keyboard from 'lucide-react/dist/esm/icons/keyboard';
import ChatInput from './chat/ChatInput';
import ChatHeader from './chat/ChatHeader';
import SearchModal from './chat/SearchModal';
import MapComponent from './MapComponent'
import MessageList from './chat/MessageList'
import ItineraryPanel from './itinerary/ItineraryPanel'
import CartPanel from './cart/CartPanel'
import { ItineraryItem, DayItinerary } from '../types'
import { useChatContext } from '../contexts/ChatContext'

interface ChatInterfaceProps {
  onBack: () => void
  showItinerary?: boolean
}

export default function ChatInterface({ onBack, showItinerary = false }: ChatInterfaceProps) {
  // Use the chat context
  const {
    messages,
    dayItineraries,
    currentTravelPlan,
    isTyping,
    isSending,
    sendMessage,
    editMessage,
    deleteMessage,
    addReaction,
    removeReaction,
    getContextualSuggestions,
    updateDayItineraries
  } = useChatContext()
  
  // UI state
  const [inputText, setInputText] = useState('')
  const [panelWidth, setPanelWidth] = useState(50)
  const [isResizing, setIsResizing] = useState(false)
  const [isMobilePanelOpen, setIsMobilePanelOpen] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null)
  const [editingText, setEditingText] = useState('')
  const [isDesktop, setIsDesktop] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearchQuery = useDebounce(searchQuery, 300) // 300ms delay
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [recognition, setRecognition] = useState<any>(null)
  const [isMapModalOpen, setIsMapModalOpen] = useState(false)
  const [selectedDayForMap, setSelectedDayForMap] = useState<DayItinerary | null>(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  
  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const resizeRef = useRef<HTMLDivElement>(null)
  const leftPanelRef = useRef<HTMLDivElement>(null)
  const rightPanelRef = useRef<HTMLDivElement>(null)

  // Drag and drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Check if desktop on mount and set client-side flag
  useEffect(() => {
    setIsClient(true)
    const checkDesktop = () => {
      const isDesktopSize = window.innerWidth >= 1024
      console.log('🖥️ Desktop check:', { windowWidth: window.innerWidth, isDesktopSize })
      setIsDesktop(isDesktopSize)
    }
    
    checkDesktop()
    window.addEventListener('resize', checkDesktop)
    
    return () => window.removeEventListener('resize', checkDesktop)
  }, [])

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = 'en-US'
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setInputText(prev => prev + transcript)
        setIsRecording(false)
      }
      
      recognition.onerror = () => {
        setIsRecording(false)
      }
      
      recognition.onend = () => {
        setIsRecording(false)
      }
      
      setRecognition(recognition)
    }
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + K for search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setIsSearchOpen(true)
      }
      // Escape to close search
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false)
        setSearchQuery('')
      }
      // Ctrl/Cmd + Enter to send message
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && inputText.trim()) {
        handleSendMessage()
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSearchOpen, inputText])

  // Filter messages based on search query
  const filteredMessages = useMemo(() => {
    if (!debouncedSearchQuery.trim()) {
      return messages || []
    }
    const lowerCaseQuery = debouncedSearchQuery.toLowerCase()
    return (messages || []).filter(msg => 
      msg.text.toLowerCase().includes(lowerCaseQuery) ||
      (msg.sender === 'user' ? 'You' : 'WanderBuddy AI').toLowerCase().includes(lowerCaseQuery)
    )
  }, [messages, debouncedSearchQuery])

  // Voice recording functions
  const startRecording = () => {
    if (recognition) {
      setIsRecording(true)
      recognition.start()
    }
  }

  const stopRecording = () => {
    if (recognition) {
      recognition.stop()
      setIsRecording(false)
    }
  }

  // Handle send message
  const handleSendMessage = async () => {
    if (!inputText.trim() || isSending) return
    
    const messageText = inputText.trim()
    setInputText('')

    await sendMessage(messageText)
  }

  // Handle drag end for itinerary items
  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event
    
    if (!over || !dayItineraries) return

    const activeId = active.id as string
    const overId = over.id as string

    if (activeId === overId) return

    const updatedDayItineraries = dayItineraries.map((day, dayIndex) => {
      const activeItemIndex = day.items.findIndex(item => item.id === activeId)
      const overItemIndex = day.items.findIndex(item => item.id === overId)
      
      if (activeItemIndex !== -1 && overItemIndex !== -1) {
        const newItems = arrayMove(day.items, activeItemIndex, overItemIndex)
        return { ...day, items: newItems }
      }
      return day
    })

    updateDayItineraries(updatedDayItineraries)
  }, [dayItineraries, updateDayItineraries])

  // Toggle day collapse
  const toggleDayCollapse = useCallback((dayIndex: number) => {
    if (!dayItineraries) return
    const updatedDayItineraries = dayItineraries.map((day, index) => 
      index === dayIndex ? { ...day, isCollapsed: !day.isCollapsed } : day
    )
    updateDayItineraries(updatedDayItineraries)
  }, [dayItineraries, updateDayItineraries])

  const handleStartEdit = useCallback((messageId: string, text: string) => {
    setEditingMessageId(messageId);
    setEditingText(text);
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingMessageId(null);
    setEditingText('');
  }, []);

  // Panel resizing logic
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsResizing(true)
    e.preventDefault()
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      const containerWidth = window.innerWidth;
      const newWidth = (e.clientX / containerWidth) * 100;
      const finalWidth = Math.max(20, Math.min(80, newWidth));

      if (leftPanelRef.current && rightPanelRef.current) {
        leftPanelRef.current.style.width = `${finalWidth}%`;
        rightPanelRef.current.style.width = `${100 - finalWidth}%`;
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      setIsResizing(false);
      const containerWidth = window.innerWidth;
      const newWidth = (e.clientX / containerWidth) * 100;
      setPanelWidth(Math.max(20, Math.min(80, newWidth)));
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing])

  // Export chat data
  const exportChatData = () => {
    const data = {
      messages: messages || [],
      dayItineraries: dayItineraries || [],
      currentTravelPlan,
      exportedAt: new Date().toISOString()
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `wanderbuddy-chat-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (!isClient) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-primary-50 to-adventure-50">
      <ChatHeader 
        onBack={onBack}
        onSearchClick={() => setIsSearchOpen(true)}
        onExportClick={exportChatData}
        onMobilePanelToggle={() => setIsMobilePanelOpen(!isMobilePanelOpen)}
        onCartClick={() => setIsCartOpen(true)}
      />

      <SearchModal 
        isOpen={isSearchOpen}
        onClose={() => {
          setIsSearchOpen(false)
          setSearchQuery('')
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filteredMessageCount={filteredMessages.length}
      />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden min-h-0">
        {/* Chat Panel - Left */}
        <div 
          ref={leftPanelRef}
          className={`flex flex-col bg-white h-full ${
            isMobilePanelOpen ? 'hidden' : 'flex'
          } lg:flex`}
          style={{
            width: isDesktop && showItinerary ? `${panelWidth}%` : '100%',
            flexShrink: 0
          }}
          onMouseEnter={() => console.log('📱 Left panel style:', { isDesktop, panelWidth, showItinerary, calculatedWidth: isDesktop && showItinerary ? `${panelWidth}%` : '100%' })}
        >
          {/* Messages */}
          <div className="flex-1 overflow-hidden min-h-0">
            <MessageList
              filteredMessages={searchQuery ? filteredMessages : messages || []}
              editingMessageId={editingMessageId}
              editingText={editingText}
              setEditingText={setEditingText}
              onStartEdit={handleStartEdit}
              onCancelEdit={handleCancelEdit}
            />
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="flex-shrink-0 border-t border-gray-200">
            <ChatInput
              inputText={inputText}
              setInputText={setInputText}
              handleSendMessage={handleSendMessage}
              isSending={isSending}
              isRecording={isRecording}
              startRecording={startRecording}
              stopRecording={stopRecording}
              recognition={recognition}
              getContextualSuggestions={getContextualSuggestions}
            />
          </div>
        </div>

        {/* Resize Handle */}
        {isDesktop && showItinerary && (
          <div
            ref={resizeRef}
            className="w-1 bg-primary-200 hover:bg-primary-300 cursor-col-resize transition-colors"
            onMouseDown={handleMouseDown}
          />
        )}

        {/* Itinerary Panel - Right */}
        {showItinerary && (
          <div 
            ref={rightPanelRef}
            className={`bg-primary-50 overflow-y-auto h-full ${
              isMobilePanelOpen ? 'flex' : 'hidden lg:flex'
            }`}
            style={{
              width: isDesktop ? `${100 - panelWidth}%` : '100%',
              flexShrink: 0
            }}
            onMouseEnter={() => console.log('📊 Right panel style:', { isDesktop, panelWidth, calculatedWidth: isDesktop ? `${100 - panelWidth}%` : '100%' })}
          >
            <ItineraryPanel
              dayItineraries={dayItineraries}
              currentTravelPlan={currentTravelPlan}
              isClient={isClient}
              sensors={sensors}
              onToggleDayCollapse={toggleDayCollapse}
              onDragEnd={handleDragEnd}
              isMapModalOpen={isMapModalOpen}
              selectedDayForMap={selectedDayForMap}
              onMapModalClose={() => {
                setIsMapModalOpen(false)
                setSelectedDayForMap(null)
              }}
              onMapModalOpen={(dayItinerary) => {
                setSelectedDayForMap(dayItinerary)
                setIsMapModalOpen(true)
              }}
            />
          </div>
        )}
      </div>

      {/* Cart Panel */}
      <CartPanel 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
      
    </div>
  )
}
