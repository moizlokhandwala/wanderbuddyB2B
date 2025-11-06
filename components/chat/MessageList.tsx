'use client'

import React, { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import Bot from 'lucide-react/dist/esm/icons/bot';
import MessageItem from './MessageItem'
import ItineraryMessage from './ItineraryMessage'
import { useChatContext } from '../../contexts/ChatContext'
import { Message } from '../../types'

interface MessageListProps {
  filteredMessages: Message[]
  editingMessageId: string | null
  editingText: string
  setEditingText: (text: string) => void
  onStartEdit: (messageId: string, text: string) => void
  onCancelEdit: () => void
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

const MessageList = ({
  filteredMessages,
  editingMessageId,
  editingText,
  setEditingText,
  onStartEdit,
  onCancelEdit
}: MessageListProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  // Get chat context
  const { messages, isTyping, addReaction, removeReaction, editMessage, deleteMessage } = useChatContext()

  const handleReaction = (messageId: string, reaction: string) => {
    addReaction(messageId, reaction)
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6">
      {filteredMessages.map((message) => (
        message.hasItinerary ? (
          <ItineraryMessage key={message.id} message={message} />
        ) : (
          <MessageItem
            key={message.id}
            message={message}
            onReaction={handleReaction}
            onEdit={editMessage}
            onDelete={deleteMessage}
            editingMessageId={editingMessageId}
            editingText={editingText}
            setEditingText={setEditingText}
            onStartEdit={onStartEdit}
            onCancelEdit={onCancelEdit}
          />
        )
      ))}

      {/* Typing indicator */}
      {isTyping && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start space-x-3"
        >
          <div className="p-2 bg-primary-600 rounded-full">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div className="bg-primary-50 rounded-2xl p-4 border border-primary-200">
            <div className="flex space-x-1">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                className="w-2 h-2 bg-primary-400 rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                className="w-2 h-2 bg-primary-400 rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                className="w-2 h-2 bg-primary-400 rounded-full"
              />
            </div>
          </div>
        </motion.div>
      )}

      <div ref={messagesEndRef} />
    </div>
  )
}

export default React.memo(MessageList)
