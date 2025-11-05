'use client'

import { useState, useRef, useEffect } from 'react'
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
import {
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ArrowLeft, Send, MapPin, Clock, DollarSign, Users, Plane, ChevronDown, ChevronRight, GripVertical, Bot, User as UserIcon, Check, CheckCheck, Menu, X, ThumbsUp, Heart, Smile, Edit3, Trash2, MoreHorizontal } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
  status?: 'sending' | 'sent' | 'delivered' | 'read'
  reactions?: { [key: string]: string[] }
  isEdited?: boolean
  isDeleted?: boolean
}

interface ItineraryItem {
  id: string
  day: number
  title: string
  description: string
  time: string
  location: string
  cost: string
  type: 'flight' | 'hotel' | 'activity' | 'restaurant'
}

interface DayItinerary {
  day: number
  date: string
  items: ItineraryItem[]
  totalCost: number
  isCollapsed: boolean
}

interface ChatInterfaceProps {
  onBack: () => void
}

export default function ChatInterface({ onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI travel companion. Tell me about your dream destination and I'll create a personalized itinerary for you!",
      sender: 'ai',
      timestamp: new Date()
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [dayItineraries, setDayItineraries] = useState<DayItinerary[]>([])
  const [panelWidth, setPanelWidth] = useState(50)
  
  // Debug panel width changes
  useEffect(() => {
    console.log('📊 Panel width changed:', panelWidth)
  }, [panelWidth])
  const [isResizing, setIsResizing] = useState(false)
  const [isMobilePanelOpen, setIsMobilePanelOpen] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null)
  const [editingText, setEditingText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const resizeRef = useRef<HTMLDivElement>(null)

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

  const generateSampleItinerary = (destination: string): DayItinerary[] => {
    const items: ItineraryItem[] = [
      {
        id: '1',
        day: 1,
        title: `Arrival in ${destination}`,
        description: 'Check into hotel and explore the city center',
        time: '2:00 PM',
        location: 'City Center',
        cost: '$150',
        type: 'hotel'
      },
      {
        id: '2',
        day: 1,
        title: 'Welcome Dinner',
        description: 'Traditional local cuisine at a highly-rated restaurant',
        time: '7:00 PM',
        location: 'Downtown',
        cost: '$80',
        type: 'restaurant'
      },
      {
        id: '3',
        day: 2,
        title: 'City Tour',
        description: 'Guided walking tour of historical landmarks',
        time: '9:00 AM',
        location: 'Historic District',
        cost: '$45',
        type: 'activity'
      },
      {
        id: '4',
        day: 2,
        title: 'Museum Visit',
        description: 'Explore the famous local museum',
        time: '2:00 PM',
        location: 'Museum District',
        cost: '$25',
        type: 'activity'
      },
      {
        id: '5',
        day: 3,
        title: 'Departure',
        description: 'Flight back home',
        time: '11:00 AM',
        location: 'Airport',
        cost: '$350',
        type: 'flight'
      }
    ]

    // Group items by day
    const dayGroups = items.reduce((acc, item) => {
      if (!acc[item.day]) {
        acc[item.day] = []
      }
      acc[item.day].push(item)
      return acc
    }, {} as Record<number, ItineraryItem[]>)

    // Convert to DayItinerary format
    return Object.entries(dayGroups).map(([day, dayItems]) => {
      const dayNum = parseInt(day)
      const totalCost = dayItems.reduce((sum, item) => {
        const cost = parseFloat(item.cost.replace('$', ''))
        return sum + cost
      }, 0)
      
      const date = new Date()
      date.setDate(date.getDate() + dayNum - 1)
      
      return {
        day: dayNum,
        date: date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
        items: dayItems,
        totalCost,
        isCollapsed: false
      }
    })
  }

  const handleSendMessage = async () => {
    if (!inputText.trim() || isSending) return

    const messageText = inputText.trim()
    setInputText('')
    setIsSending(true)
    
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
      status: 'sending'
    }

    setMessages(prev => [...prev, userMessage])
    
    // Update message status to sent
    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === userMessage.id ? { ...msg, status: 'sent' } : msg
      ))
    }, 500)
    
    setIsTyping(true)
    setIsSending(false)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: `Great choice! I've created a personalized itinerary for your trip. Based on your preferences, I've included a mix of cultural experiences, local cuisine, and must-see attractions. The itinerary is displayed on the right panel with detailed timings and costs.`,
        sender: 'ai',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
      
      // Mark user message as read
      setMessages(prev => prev.map(msg => 
        msg.sender === 'user' && msg.status === 'sent' ? { ...msg, status: 'read' } : msg
      ))

      // Generate sample itinerary
      const destination = inputText.includes('Paris') ? 'Paris' : 
                         inputText.includes('Tokyo') ? 'Tokyo' : 
                         inputText.includes('London') ? 'London' : 'Your Destination'
      setDayItineraries(generateSampleItinerary(destination))
    }, 1500)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'flight': return <Plane className="h-4 w-4" />
      case 'hotel': return <MapPin className="h-4 w-4" />
      case 'activity': return <Users className="h-4 w-4" />
      case 'restaurant': return <DollarSign className="h-4 w-4" />
      default: return <MapPin className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'flight': return 'bg-blue-100 text-blue-600'
      case 'hotel': return 'bg-green-100 text-green-600'
      case 'activity': return 'bg-purple-100 text-purple-600'
      case 'restaurant': return 'bg-orange-100 text-orange-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  const toggleDayCollapse = (dayIndex: number) => {
    setDayItineraries(prev => 
      prev.map((day, index) => 
        index === dayIndex ? { ...day, isCollapsed: !day.isCollapsed } : day
      )
    )
  }

  // Sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  // Drag and drop reordering
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over || active.id === over.id) return

    // Extract day index from the container ID
    const activeContainer = active.data.current?.sortable?.containerId
    const overContainer = over.data.current?.sortable?.containerId || over.id

    if (!activeContainer || !overContainer) return

    const dayIndex = parseInt(activeContainer.toString().split('-')[1])

    setDayItineraries(prev => 
      prev.map((day, index) => {
        if (index === dayIndex) {
          const oldIndex = day.items.findIndex(item => item.id === active.id)
          const newIndex = day.items.findIndex(item => item.id === over.id)
          
          if (oldIndex !== -1 && newIndex !== -1) {
            const newItems = arrayMove(day.items, oldIndex, newIndex)
            return { ...day, items: newItems }
          }
        }
        return day
      })
    )
  }

  // Resizing functionality
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      console.log('🖱️ Mouse move:', { isResizing, isDesktop, clientX: e.clientX, windowWidth: window.innerWidth })
      if (!isResizing || !isDesktop) return
      const newWidth = (e.clientX / window.innerWidth) * 100
      console.log('📏 Calculating width:', { clientX: e.clientX, windowWidth: window.innerWidth, newWidth })
      if (newWidth >= 20 && newWidth <= 80) {
        console.log('✅ Setting panel width:', newWidth)
        setPanelWidth(newWidth)
      } else {
        console.log('❌ Width out of bounds:', newWidth)
      }
    }

    const handleMouseUp = () => {
      console.log('🖱️ Mouse up - stopping resize')
      setIsResizing(false)
    }

    if (isResizing) {
      console.log('🎯 Starting resize mode')
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.body.style.cursor = 'col-resize'
      document.body.style.userSelect = 'none'
    } else {
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
  }, [isResizing, isDesktop])

  // Auto-resize textarea
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value)
    
    // Auto-resize
    const textarea = e.target
    textarea.style.height = 'auto'
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px'
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  // Sortable Item Component
  const SortableItem = ({ item, itemIndex }: { item: ItineraryItem, itemIndex: number }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: item.id })

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
    }

    return (
      <motion.div
        ref={setNodeRef}
        style={style}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: itemIndex * 0.05 }}
        className={`bg-primary-50 rounded-lg p-4 border border-primary-100 transition-all ${
          isDragging 
            ? 'shadow-lg rotate-2 scale-105 bg-white border-primary-300 z-50' 
            : 'hover:shadow-md'
        }`}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div 
              {...attributes}
              {...listeners}
              className="cursor-grab active:cursor-grabbing p-1 hover:bg-primary-100 rounded transition-colors"
            >
              <GripVertical className="h-4 w-4 text-primary-400" />
            </div>
            <div className={`p-2 rounded-lg ${getTypeColor(item.type)}`}>
              {getTypeIcon(item.type)}
            </div>
            <div>
              <h4 className="font-semibold text-adventure-800">{item.title}</h4>
            </div>
          </div>
          <span className="text-sm font-medium text-primary-600">{item.cost}</span>
        </div>
        
        <p className="text-adventure-700 mb-3 ml-11">{item.description}</p>
        
        <div className="flex items-center justify-between text-sm text-adventure-600 ml-11">
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>{item.time}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="h-3 w-3" />
            <span>{item.location}</span>
          </div>
        </div>
      </motion.div>
    )
  }

  const getMessageStatus = (status?: string) => {
    switch (status) {
      case 'sending':
        return <Clock className="h-3 w-3 text-gray-400 animate-pulse" />
      case 'sent':
        return <Check className="h-3 w-3 text-gray-400" />
      case 'delivered':
        return <CheckCheck className="h-3 w-3 text-gray-400" />
      case 'read':
        return <CheckCheck className="h-3 w-3 text-primary-500" />
      default:
        return null
    }
  }

  // Message reactions
  const addReaction = (messageId: string, reaction: string) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId) {
        const reactions = msg.reactions || {}
        const currentReactions = reactions[reaction] || []
        const userId = 'current-user' // In real app, get from auth
        
        if (currentReactions.includes(userId)) {
          // Remove reaction
          const newReactions = currentReactions.filter(id => id !== userId)
          if (newReactions.length === 0) {
            delete reactions[reaction]
          } else {
            reactions[reaction] = newReactions
          }
        } else {
          // Add reaction
          reactions[reaction] = [...currentReactions, userId]
        }
        
        return { ...msg, reactions }
      }
      return msg
    }))
  }

  // Edit message
  const startEditMessage = (messageId: string, text: string) => {
    setEditingMessageId(messageId)
    setEditingText(text)
  }

  const saveEditMessage = () => {
    if (!editingMessageId || !editingText.trim()) return
    
    setMessages(prev => prev.map(msg => 
      msg.id === editingMessageId 
        ? { ...msg, text: editingText.trim(), isEdited: true }
        : msg
    ))
    
    setEditingMessageId(null)
    setEditingText('')
  }

  const cancelEditMessage = () => {
    setEditingMessageId(null)
    setEditingText('')
  }

  // Delete message
  const deleteMessage = (messageId: string) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, text: 'This message was deleted', isDeleted: true }
        : msg
    ))
  }

  // Loading skeleton component
  const MessageSkeleton = () => (
    <div className="flex items-start space-x-3 animate-pulse">
      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
      <div className="flex-1">
        <div className="h-3 bg-gray-200 rounded w-20 mb-2"></div>
        <div className="bg-gray-100 rounded-2xl p-4">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    </div>
  )

  // Markdown-like formatting (simple implementation)
  const formatText = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 px-1 rounded text-sm">$1</code>')
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-primary-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-primary-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-primary-600" />
            </button>
            <div>
              <h1 className="text-xl font-semibold text-adventure-800">WanderBuddy Chat</h1>
              <p className="text-sm text-adventure-600">Plan your perfect trip</p>
            </div>
          </div>
          
          {/* Mobile Panel Toggle */}
          <button
            onClick={() => setIsMobilePanelOpen(!isMobilePanelOpen)}
            className="lg:hidden p-2 hover:bg-primary-50 rounded-lg transition-colors"
          >
            {isMobilePanelOpen ? (
              <X className="h-5 w-5 text-primary-600" />
            ) : (
              <Menu className="h-5 w-5 text-primary-600" />
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Chat Panel - Left */}
        <div 
          className={`flex flex-col bg-white border-r border-primary-200 ${
            isMobilePanelOpen ? 'hidden lg:flex' : 'flex'
          }`}
          style={{ 
            width: isDesktop ? `${panelWidth}%` : '100%',
            minWidth: isDesktop ? '300px' : 'auto'
          }}
          onMouseEnter={() => console.log('📱 Left panel style:', { isDesktop, panelWidth, calculatedWidth: isDesktop ? `${panelWidth}%` : '100%' })}
        >
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-start space-x-3 ${
                  message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                {/* Avatar */}
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.sender === 'user' 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gradient-to-br from-primary-500 to-primary-600 text-white'
                }`}>
                  {message.sender === 'user' ? (
                    <UserIcon className="h-4 w-4" />
                  ) : (
                    <Bot className="h-4 w-4" />
                  )}
                </div>

                {/* Message Content */}
                <div className={`flex-1 ${
                  message.sender === 'user' ? 'text-right' : 'text-left'
                }`}>
                  {/* Sender Name & Time */}
                  <div className={`flex items-center space-x-2 mb-1 text-xs text-adventure-500 ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}>
                    <span className="font-medium">
                      {message.sender === 'user' ? 'You' : 'WanderBuddy AI'}
                    </span>
                    <span>•</span>
                    <span>{formatTime(message.timestamp)}</span>
                  </div>

                  {/* Message Bubble */}
                  <div className={`inline-block max-w-xs lg:max-w-md ${
                    message.sender === 'user' ? 'ml-auto' : 'mr-auto'
                  }`}>
                    <div
                      className={`px-4 py-3 rounded-2xl shadow-sm ${
                        message.sender === 'user'
                          ? 'bg-primary-100 text-primary-800 border border-primary-200 rounded-br-md'
                          : 'bg-white border border-primary-100 text-adventure-800 rounded-bl-md'
                      }`}
                    >
                      {editingMessageId === message.id ? (
                        <div className="space-y-2">
                          <textarea
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            className="w-full p-2 border border-primary-200 rounded text-sm resize-none"
                            rows={2}
                          />
                          <div className="flex space-x-2">
                            <button
                              onClick={saveEditMessage}
                              className="px-3 py-1 bg-primary-600 text-white text-xs rounded hover:bg-primary-700"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEditMessage}
                              className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded hover:bg-gray-300"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div 
                            className={`text-sm leading-relaxed whitespace-pre-wrap ${
                              message.isDeleted ? 'italic text-gray-500' : ''
                            }`}
                            dangerouslySetInnerHTML={{ __html: formatText(message.text) }}
                          />
                          {message.isEdited && !message.isDeleted && (
                            <span className="text-xs text-gray-400 ml-2">(edited)</span>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Message Actions & Reactions */}
                  {!message.isDeleted && (
                    <div className="mt-2 space-y-2">
                      {/* Reactions */}
                      {message.reactions && Object.keys(message.reactions).length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {Object.entries(message.reactions).map(([reaction, users]) => (
                            <button
                              key={reaction}
                              onClick={() => addReaction(message.id, reaction)}
                              className="flex items-center space-x-1 px-2 py-1 bg-primary-50 hover:bg-primary-100 rounded-full text-xs transition-colors"
                            >
                              <span>{reaction}</span>
                              <span className="text-primary-600">{users.length}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className={`flex items-center space-x-2 ${
                        message.sender === 'user' ? 'justify-end' : 'justify-start'
                      }`}>
                        {/* Reaction Buttons */}
                        <div className="flex space-x-1">
                          <button
                            onClick={() => addReaction(message.id, '👍')}
                            className="p-1 hover:bg-primary-50 rounded text-xs transition-colors"
                            title="Like"
                          >
                            <ThumbsUp className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => addReaction(message.id, '❤️')}
                            className="p-1 hover:bg-primary-50 rounded text-xs transition-colors"
                            title="Love"
                          >
                            <Heart className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => addReaction(message.id, '😊')}
                            className="p-1 hover:bg-primary-50 rounded text-xs transition-colors"
                            title="Smile"
                          >
                            <Smile className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Edit/Delete for user messages */}
                        {message.sender === 'user' && (
                          <div className="flex space-x-1">
                            <button
                              onClick={() => startEditMessage(message.id, message.text)}
                              className="p-1 hover:bg-primary-50 rounded text-xs transition-colors"
                              title="Edit"
                            >
                              <Edit3 className="h-3 w-3" />
                            </button>
                            <button
                              onClick={() => deleteMessage(message.id)}
                              className="p-1 hover:bg-red-50 rounded text-xs transition-colors text-red-600"
                              title="Delete"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Message Status */}
                  {message.sender === 'user' && (
                    <div className="flex items-center justify-end mt-1 space-x-1">
                      {getMessageStatus(message.status)}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Loading Skeletons */}
            {isLoading && (
              <>
                <MessageSkeleton />
                <MessageSkeleton />
              </>
            )}

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start space-x-3"
              >
                {/* AI Avatar */}
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center">
                  <Bot className="h-4 w-4" />
                </div>

                {/* Typing Content */}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1 text-xs text-adventure-500">
                    <span className="font-medium">WanderBuddy AI</span>
                    <span>•</span>
                    <span>typing...</span>
                  </div>
                  
                  <div className="inline-block">
                    <div className="bg-white border border-primary-100 px-4 py-3 rounded-2xl rounded-bl-md shadow-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-6 border-t border-primary-200 bg-white">
            <div className="flex items-end space-x-4">
              <div className="flex-1 relative">
                <textarea
                  ref={textareaRef}
                  value={inputText}
                  onChange={handleTextareaChange}
                  onKeyPress={handleKeyPress}
                  placeholder="Tell me about your dream destination... (Press Enter to send, Shift+Enter for new line)"
                  className="w-full px-4 py-3 pr-12 border border-primary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none min-h-[48px] max-h-[120px] transition-all"
                  rows={1}
                  disabled={isSending}
                />
                
                {/* Character count for long messages */}
                {inputText.length > 100 && (
                  <div className="absolute bottom-2 right-2 text-xs text-adventure-400">
                    {inputText.length}/1000
                  </div>
                )}
              </div>
              
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isSending}
                className={`p-3 rounded-xl transition-all duration-200 ${
                  inputText.trim() && !isSending
                    ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isSending ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </button>
            </div>
            
            {/* Quick Actions */}
            <div className="flex items-center space-x-2 mt-3">
              <span className="text-xs text-adventure-500">Quick suggestions:</span>
              <button 
                onClick={() => setInputText('Plan a 5-day trip to Paris')}
                className="px-3 py-1 text-xs bg-primary-50 text-primary-600 rounded-full hover:bg-primary-100 transition-colors"
              >
                Paris Trip
              </button>
              <button 
                onClick={() => setInputText('I want a romantic getaway for 2')}
                className="px-3 py-1 text-xs bg-primary-50 text-primary-600 rounded-full hover:bg-primary-100 transition-colors"
              >
                Romantic Getaway
              </button>
              <button 
                onClick={() => setInputText('Adventure trip with outdoor activities')}
                className="px-3 py-1 text-xs bg-primary-50 text-primary-600 rounded-full hover:bg-primary-100 transition-colors"
              >
                Adventure
              </button>
            </div>
          </div>
        </div>

        {/* Resize Handle */}
        {isDesktop && (
          <div 
            ref={resizeRef}
            className="w-1 bg-primary-200 hover:bg-primary-300 cursor-col-resize flex items-center justify-center group transition-colors"
            onMouseDown={() => {
              console.log('🎯 Resize handle clicked - starting resize')
              setIsResizing(true)
            }}
          >
            <GripVertical className="h-4 w-4 text-primary-400 group-hover:text-primary-600" />
          </div>
        )}

        {/* Itinerary Panel - Right */}
        <div 
          className={`bg-primary-50 overflow-y-auto ${
            isMobilePanelOpen ? 'flex' : 'hidden lg:flex'
          }`}
          style={{
            width: isDesktop ? `${100 - panelWidth}%` : '100%',
            flexShrink: 0
          }}
          onMouseEnter={() => console.log('📊 Right panel style:', { isDesktop, panelWidth, calculatedWidth: isDesktop ? `${100 - panelWidth}%` : '100%' })}
        >
          <div className="p-6 w-full">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-adventure-800 mb-2">Your Itinerary</h2>
              <p className="text-adventure-600">Personalized travel plan generated by AI</p>
            </div>

            {dayItineraries.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-12 w-12 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-adventure-800 mb-2">No Itinerary Yet</h3>
                <p className="text-adventure-600">Start chatting to generate your personalized travel plan!</p>
              </div>
            ) : (
              <div className="space-y-6 w-full">
                {isClient ? (
                  <DndContext 
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                  >
                  {/* Summary */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-primary-200 w-full">
                    <h3 className="font-semibold text-adventure-800 mb-4">Trip Summary</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-primary-600" />
                        <span className="text-sm text-adventure-700">{dayItineraries.length} Days</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-primary-600" />
                        <span className="text-sm text-adventure-700">
                          ${dayItineraries.reduce((sum, day) => sum + day.totalCost, 0).toFixed(0)} Total
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Day-wise Itinerary */}
                  <div className="space-y-4 w-full">
                  {dayItineraries.map((dayItinerary, dayIndex) => (
                    <motion.div
                      key={dayItinerary.day}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: dayIndex * 0.1 }}
                      className="bg-white rounded-xl shadow-sm border border-primary-200 overflow-hidden w-full"
                    >
                      {/* Day Header */}
                      <button
                        onClick={() => toggleDayCollapse(dayIndex)}
                        className="w-full px-6 py-4 flex items-center justify-between hover:bg-primary-50 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                            {dayItinerary.day}
                          </div>
                          <div className="text-left">
                            <h3 className="font-semibold text-adventure-800">Day {dayItinerary.day}</h3>
                            <p className="text-sm text-adventure-600">{dayItinerary.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-medium text-primary-600">
                            ${dayItinerary.totalCost.toFixed(0)}
                          </span>
                          {dayItinerary.isCollapsed ? (
                            <ChevronRight className="h-5 w-5 text-adventure-400" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-adventure-400" />
                          )}
                        </div>
                      </button>

                      {/* Day Items */}
                      {!dayItinerary.isCollapsed && (
                        <SortableContext 
                          items={dayItinerary.items.map(item => item.id)}
                          strategy={verticalListSortingStrategy}
                        >
                          <div className="px-6 pb-6 space-y-4">
                            {dayItinerary.items.map((item: ItineraryItem, itemIndex: number) => (
                              <SortableItem 
                                key={item.id} 
                                item={item} 
                                itemIndex={itemIndex} 
                              />
                            ))}
                          </div>
                        </SortableContext>
                      )}
                    </motion.div>
                  ))}
                    </div>
                  </DndContext>
                ) : (
                  // Fallback for server-side rendering
                  <>
                    {/* Summary */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-primary-200 w-full">
                      <h3 className="font-semibold text-adventure-800 mb-4">Trip Summary</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-primary-600" />
                          <span className="text-sm text-adventure-700">{dayItineraries.length} Days</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-primary-600" />
                          <span className="text-sm text-adventure-700">
                            ${dayItineraries.reduce((sum, day) => sum + day.totalCost, 0).toFixed(0)} Total
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Day-wise Itinerary - Static version */}
                    <div className="space-y-4 w-full">
                      {dayItineraries.map((dayItinerary, dayIndex) => (
                        <motion.div
                          key={dayItinerary.day}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: dayIndex * 0.1 }}
                          className="bg-white rounded-xl shadow-sm border border-primary-200 overflow-hidden w-full"
                        >
                          {/* Day Header */}
                          <button
                            onClick={() => toggleDayCollapse(dayIndex)}
                            className="w-full px-6 py-4 flex items-center justify-between hover:bg-primary-50 transition-colors"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                                {dayItinerary.day}
                              </div>
                              <div className="text-left">
                                <h3 className="font-semibold text-adventure-800">Day {dayItinerary.day}</h3>
                                <p className="text-sm text-adventure-600">{dayItinerary.date}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className="text-sm font-medium text-primary-600">
                                ${dayItinerary.totalCost.toFixed(0)}
                              </span>
                              {dayItinerary.isCollapsed ? (
                                <ChevronRight className="h-5 w-5 text-adventure-400" />
                              ) : (
                                <ChevronDown className="h-5 w-5 text-adventure-400" />
                              )}
                            </div>
                          </button>

                          {/* Day Items - Static */}
                          {!dayItinerary.isCollapsed && (
                            <div className="px-6 pb-6 space-y-4">
                              {dayItinerary.items.map((item: ItineraryItem, itemIndex: number) => (
                                <motion.div
                                  key={item.id}
                                  initial={{ opacity: 0, x: 20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: itemIndex * 0.05 }}
                                  className="bg-primary-50 rounded-lg p-4 border border-primary-100"
                                >
                                  <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center space-x-3">
                                      <div className={`p-2 rounded-lg ${getTypeColor(item.type)}`}>
                                        {getTypeIcon(item.type)}
                                      </div>
                                      <div>
                                        <h4 className="font-semibold text-adventure-800">{item.title}</h4>
                                      </div>
                                    </div>
                                    <span className="text-sm font-medium text-primary-600">{item.cost}</span>
                                  </div>
                                  
                                  <p className="text-adventure-700 mb-3 ml-11">{item.description}</p>
                                  
                                  <div className="flex items-center justify-between text-sm text-adventure-600 ml-11">
                                    <div className="flex items-center space-x-1">
                                      <Clock className="h-3 w-3" />
                                      <span>{item.time}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                      <MapPin className="h-3 w-3" />
                                      <span>{item.location}</span>
                                    </div>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
