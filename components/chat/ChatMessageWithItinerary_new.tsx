'use client'

import type { Message } from '@/types'
import ItineraryMessage from './ItineraryMessage'

interface ChatMessageProps {
  message: Message
}

export default function ChatMessageWithItinerary({ message }: ChatMessageProps) {
  return <ItineraryMessage message={message} />
}