'use client'

import { useRef, useEffect } from 'react'
import Send from 'lucide-react/dist/esm/icons/send'
import Mic from 'lucide-react/dist/esm/icons/mic'
import MicOff from 'lucide-react/dist/esm/icons/mic-off'
import Keyboard from 'lucide-react/dist/esm/icons/keyboard'

interface ChatInputProps {
  inputText: string
  setInputText: (text: string) => void
  handleSendMessage: () => void
  isSending: boolean
  isRecording: boolean
  startRecording: () => void
  stopRecording: () => void
  recognition: any
  getContextualSuggestions: () => string[]
}

export default function ChatInput({
  inputText,
  setInputText,
  handleSendMessage,
  isSending,
  isRecording,
  startRecording,
  stopRecording,
  recognition,
  getContextualSuggestions,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Handle textarea auto-resize
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value)
  }

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        120
      )}px`
    }
  }, [inputText])

  // Handle key press in textarea
  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="p-4 border-t border-primary-200">
      {/* Contextual Suggestions */}
      {getContextualSuggestions && getContextualSuggestions().length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-adventure-600 mb-2">Smart suggestions:</p>
          <div className="flex flex-wrap gap-2">
            {getContextualSuggestions().map((suggestion, index) => (
              <button
                key={index}
                onClick={() => setInputText(suggestion)}
                className="px-3 py-1 text-xs bg-primary-100 text-primary-700 rounded-full hover:bg-primary-200 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-end space-x-2">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={inputText}
            onChange={handleTextareaChange}
            onKeyPress={handleKeyPress}
            placeholder="Describe the itinerary you want to create... (e.g., '7-day honeymoon in Bali for the Johnsons, $8000 budget') - Press Enter to send"
            className="w-full p-3 border border-primary-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            rows={1}
            style={{ minHeight: '44px', maxHeight: '120px' }}
          />
        </div>

        {/* Voice Input */}
        {recognition && (
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`p-3 rounded-lg transition-colors ${
              isRecording
                ? 'bg-red-500 text-white'
                : 'bg-primary-100 text-primary-600 hover:bg-primary-200'
            }`}
            title={isRecording ? 'Stop recording' : 'Start voice input'}
          >
            {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>
        )}

        <button
          onClick={handleSendMessage}
          disabled={!inputText.trim() || isSending}
          className="p-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Send className="h-5 w-5" />
        </button>
      </div>

      <div className="flex items-center justify-between mt-2 text-xs text-adventure-500">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <Keyboard className="h-3 w-3" />
            <span>Ctrl+K: Search</span>
          </span>
          <span>Ctrl+Enter: Send</span>
          {recognition && <span>Voice Available</span>}
        </div>
      </div>
    </div>
  )
}
