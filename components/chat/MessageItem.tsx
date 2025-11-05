'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Bot from 'lucide-react/dist/esm/icons/bot';
import UserIcon from 'lucide-react/dist/esm/icons/user';
import Check from 'lucide-react/dist/esm/icons/check';
import CheckCheck from 'lucide-react/dist/esm/icons/check-check';
import Clock from 'lucide-react/dist/esm/icons/clock';
import ThumbsUp from 'lucide-react/dist/esm/icons/thumbs-up';
import Heart from 'lucide-react/dist/esm/icons/heart';
import Smile from 'lucide-react/dist/esm/icons/smile';
import Edit3 from 'lucide-react/dist/esm/icons/edit-3';
import Trash2 from 'lucide-react/dist/esm/icons/trash-2';
import { Message } from '../../types'

interface MessageItemProps {
  message: Message
  onReaction: (messageId: string, reaction: string) => void
  onEdit: (messageId: string, newText: string) => void
  onDelete: (messageId: string) => void
  onStartEdit: (messageId: string, text: string) => void
  onCancelEdit: () => void
  editingMessageId: string | null
  editingText: string
  setEditingText: (text: string) => void
}

const MessageItem = ({
  message,
  onReaction,
  onEdit,
  onDelete,
  onStartEdit,
  onCancelEdit,
  editingMessageId,
  editingText,
  setEditingText
}: MessageItemProps) => {
  const formatTime = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    if (!dateObj || isNaN(dateObj.getTime())) {
      return 'Invalid time'
    }
    return dateObj.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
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

  const formatText = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 px-1 rounded text-sm">$1</code>')
  }

  const handleSaveEdit = () => {
    if (editingText.trim()) {
      onEdit(message.id, editingText.trim())
    }
  }

  return (
    <motion.div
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
                    onClick={handleSaveEdit}
                    className="px-3 py-1 bg-primary-600 text-white text-xs rounded hover:bg-primary-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={onCancelEdit}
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
                    onClick={() => onReaction(message.id, reaction)}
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
                  onClick={() => onReaction(message.id, '👍')}
                  className="p-1 hover:bg-primary-50 rounded text-xs transition-colors"
                  title="Like"
                >
                  <ThumbsUp className="h-3 w-3" />
                </button>
                <button
                  onClick={() => onReaction(message.id, '❤️')}
                  className="p-1 hover:bg-primary-50 rounded text-xs transition-colors"
                  title="Love"
                >
                  <Heart className="h-3 w-3" />
                </button>
                <button
                  onClick={() => onReaction(message.id, '😊')}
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
                    onClick={() => onStartEdit(message.id, message.text)}
                    className="p-1 hover:bg-primary-50 rounded text-xs transition-colors"
                    title="Edit"
                  >
                    <Edit3 className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => onDelete(message.id)}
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
  )
}

export default React.memo(MessageItem)
