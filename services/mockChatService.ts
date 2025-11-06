import { Message, ChatSession, TravelPlan, MessageRequest, MessageResponse } from '../types'
import { generateMockItinerary, detectDestination } from '../data/mockItineraries'

// Mock chat service to simulate AI responses
export class MockChatService {
  private sessions: Map<string, ChatSession> = new Map()

  // Generate AI response based on user message
  async generateResponse(request: MessageRequest): Promise<MessageResponse> {
    const { text, sessionId } = request
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))
      
      const session = this.getOrCreateSession(sessionId)
      
      // Check if we should generate an itinerary
      let travelPlan: TravelPlan | undefined
      console.log('🔍 Checking if should generate itinerary for:', text)
      const shouldGenerate = this.shouldGenerateItinerary(text)
      console.log('🎯 Should generate itinerary:', shouldGenerate)
      
      if (shouldGenerate) {
        const destination = detectDestination(text)
        const duration = this.extractDuration(text)
        console.log('📍 Detected destination:', destination, 'Duration:', duration)
        travelPlan = generateMockItinerary(destination, duration)
        console.log('🗺️ Generated travel plan:', travelPlan)
        session.travelPlan = travelPlan
      }
      
      const aiMessage = this.createAIMessage(text, session, shouldGenerate)
      
      // Add message to session
      session.messages.push(aiMessage)
      session.updatedAt = new Date()
      
      return {
        success: true,
        data: {
          message: aiMessage,
          travelPlan
        }
      }
    } catch (error) {
      return {
        success: false,
        error: 'Failed to generate AI response'
      }
    }
  }

  // Get or create chat session
  private getOrCreateSession(sessionId: string): ChatSession {
    if (!this.sessions.has(sessionId)) {
      const session: ChatSession = {
        id: sessionId,
        messages: [
          {
            id: 'welcome-1',
            text: "Hello! I'm your AI travel companion. Tell me about your dream destination and I'll create a personalized itinerary for you!",
            sender: 'ai',
            timestamp: new Date()
          },
          {
            id: 'user-demo',
            text: "Can you create a 3-day corporate retreat itinerary for Miami Beach?",
            sender: 'user',
            timestamp: new Date(Date.now() + 1000)
          },
          {
            id: 'ai-itinerary-demo',
            text: "I've created a comprehensive 3-day Miami corporate retreat itinerary for your team. The plan includes luxury accommodations, team building activities, and networking opportunities, all carefully curated for a professional group experience.",
            sender: 'ai',
            timestamp: new Date(Date.now() + 2000),
            hasItinerary: true
          }
        ],
        createdAt: new Date(),
        updatedAt: new Date()
      }
      this.sessions.set(sessionId, session)
    }
    return this.sessions.get(sessionId)!
  }

  // Create AI message based on user input
  private createAIMessage(userText: string, session: ChatSession, hasItinerary: boolean = false): Message {
    const responses = this.getContextualResponses(userText, session)
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    
    return {
      id: `ai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text: randomResponse,
      sender: 'ai',
      timestamp: new Date(),
      hasItinerary
    }
  }

  // Get contextual AI responses
  private getContextualResponses(userText: string, session: ChatSession): string[] {
    const lowerText = userText.toLowerCase()
    
    // Destination-specific responses
    if (lowerText.includes('paris')) {
      return [
        "Ah, Paris! The City of Light is absolutely magical. I've created a wonderful itinerary that includes the Eiffel Tower, Louvre Museum, and charming Montmartre district. You'll experience the best of French culture, cuisine, and romance!",
        "Paris is an excellent choice! I've crafted an itinerary that balances iconic landmarks with authentic local experiences. From world-class museums to cozy bistros, your Parisian adventure will be unforgettable."
      ]
    }
    
    if (lowerText.includes('tokyo')) {
      return [
        "Tokyo is incredible! I've designed an itinerary that showcases both traditional and modern Japan. From ancient temples in Asakusa to the bustling streets of Shibuya, you'll experience the full spectrum of Japanese culture.",
        "What an exciting destination! Your Tokyo itinerary includes must-see spots like Senso-ji Temple, the famous Tsukiji Fish Market, and trendy Harajuku. Get ready for an amazing blend of tradition and innovation!"
      ]
    }
    
    if (lowerText.includes('london')) {
      return [
        "London is a fantastic choice! I've created an itinerary featuring iconic landmarks like Big Ben, the Tower of London, and world-class museums. You'll love exploring this historic city with its perfect blend of tradition and modernity.",
        "Brilliant choice! Your London adventure includes royal palaces, historic sites, and vibrant markets. From Westminster to Covent Garden, you'll experience the best of British culture and history."
      ]
    }
    
    // Budget-related responses
    if (lowerText.includes('budget') || lowerText.includes('cheap') || lowerText.includes('affordable')) {
      return [
        "I understand you're looking for budget-friendly options! I've included free attractions, affordable local eateries, and cost-effective transportation in your itinerary. Great experiences don't have to break the bank!",
        "Perfect! I've optimized your itinerary for value, including free museums, local markets, and budget accommodations while still ensuring you don't miss the must-see attractions."
      ]
    }
    
    // Duration-related responses
    if (lowerText.includes('week') || lowerText.includes('7 day')) {
      return [
        "A week is perfect for really immersing yourself in the destination! I've created a comprehensive 7-day itinerary that balances must-see attractions with relaxation time and local experiences.",
        "Excellent! With a full week, we can include both the major highlights and some hidden gems. Your itinerary has a great mix of culture, cuisine, and adventure."
      ]
    }
    
    // Modification requests
    if (lowerText.includes('change') || lowerText.includes('modify') || lowerText.includes('different')) {
      return [
        "Of course! I can definitely adjust the itinerary to better match your preferences. What specific changes would you like to make?",
        "No problem at all! I'm here to customize your trip exactly how you want it. Tell me what you'd like to change and I'll update the itinerary accordingly."
      ]
    }
    
    // General responses
    return [
      "Great choice! I've created a personalized itinerary based on your preferences. The plan includes a perfect mix of cultural experiences, local cuisine, and must-see attractions. Check out the detailed schedule on the right!",
      "Wonderful! I've crafted an amazing itinerary that captures the essence of your chosen destination. You'll find detailed timings, costs, and locations for each activity. This is going to be an incredible trip!",
      "Excellent! Your personalized travel plan is ready. I've included the best attractions, authentic local experiences, and practical details to make your trip unforgettable. Take a look at the itinerary panel for all the details!"
    ]
  }

  // Check if we should generate an itinerary
  private shouldGenerateItinerary(text: string): boolean {
    const lowerText = text.toLowerCase()
    const triggerWords = ['trip', 'travel', 'visit', 'go to', 'plan', 'itinerary', 'vacation', 'holiday']
    
    // Check for trigger words
    const hasTriggerWords = triggerWords.some(word => lowerText.includes(word))
    
    // Also check if text contains a known destination
    const hasDestination = detectDestination(text) !== 'Paris' // detectDestination returns 'Paris' as default
    
    // Check if it's just a destination name (like "Paris", "Tokyo", etc.)
    const destinationNames = ['paris', 'tokyo', 'london', 'new york', 'rome', 'barcelona', 'amsterdam', 'berlin', 'madrid', 'vienna']
    const isDestinationOnly = destinationNames.some(dest => lowerText.includes(dest))
    
    return hasTriggerWords || hasDestination || isDestinationOnly
  }

  // Extract duration from user message
  private extractDuration(text: string): number {
    const lowerText = text.toLowerCase()
    
    // Look for specific numbers
    const dayMatch = lowerText.match(/(\d+)\s*days?/)
    if (dayMatch) return parseInt(dayMatch[1])
    
    const weekMatch = lowerText.match(/(\d+)\s*weeks?/)
    if (weekMatch) return parseInt(weekMatch[1]) * 7
    
    // Look for written numbers
    if (lowerText.includes('week')) return 7
    if (lowerText.includes('five') || lowerText.includes('5')) return 5
    if (lowerText.includes('four') || lowerText.includes('4')) return 4
    if (lowerText.includes('three') || lowerText.includes('3')) return 3
    if (lowerText.includes('two') || lowerText.includes('2')) return 2
    
    // Default duration
    return 3
  }

  // Get session by ID
  getSession(sessionId: string): ChatSession | null {
    return this.sessions.get(sessionId) || null
  }

  // Get or create session (public method)
  createSession(sessionId: string): ChatSession {
    return this.getOrCreateSession(sessionId)
  }

  // Save message to session
  saveMessage(sessionId: string, message: Message): void {
    const session = this.getOrCreateSession(sessionId)
    session.messages.push(message)
    session.updatedAt = new Date()
  }

  // Update message status
  updateMessageStatus(sessionId: string, messageId: string, status: Message['status']): void {
    const session = this.getSession(sessionId)
    if (session) {
      const message = session.messages.find(m => m.id === messageId)
      if (message) {
        message.status = status
        session.updatedAt = new Date()
      }
    }
  }
}

// Singleton instance
export const mockChatService = new MockChatService()
