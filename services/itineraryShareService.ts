import { TravelPlan, DayItinerary, Customer } from '../types'

export interface ShareableItinerary {
  id: string
  travelPlan: TravelPlan
  dayItineraries: DayItinerary[]
  customer: Customer | null
  agentInfo: {
    agencyName: string
    agentName: string
    email: string
    phone?: string
  }
  createdAt: Date
  expiresAt?: Date
  isPublic: boolean
  viewCount: number
  lastViewedAt?: Date
}

class ItineraryShareService {
  private readonly STORAGE_KEY = 'wanderbuddy_shared_itineraries'
  
  // Generate a shareable itinerary
  generateShareableItinerary(
    travelPlan: TravelPlan,
    dayItineraries: DayItinerary[],
    customer: Customer | null,
    agentInfo: {
      agencyName: string
      agentName: string
      email: string
      phone?: string
    }
  ): ShareableItinerary {
    const shareableId = this.generateShareId()
    const expiryDate = new Date()
    expiryDate.setDate(expiryDate.getDate() + 30) // Expires in 30 days
    
    const shareableItinerary: ShareableItinerary = {
      id: shareableId,
      travelPlan,
      dayItineraries,
      customer,
      agentInfo,
      createdAt: new Date(),
      expiresAt: expiryDate,
      isPublic: true,
      viewCount: 0
    }
    
    this.saveShareableItinerary(shareableItinerary)
    return shareableItinerary
  }
  
  // Generate unique share ID
  private generateShareId(): string {
    const timestamp = Date.now().toString(36)
    const random = Math.random().toString(36).substr(2, 9)
    return `itinerary-${timestamp}-${random}`
  }
  
  // Save shareable itinerary to localStorage (in real app, this would be API)
  private saveShareableItinerary(itinerary: ShareableItinerary): void {
    try {
      const stored = this.getStoredItineraries()
      stored[itinerary.id] = itinerary
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(stored))
    } catch (error) {
      console.error('Error saving shareable itinerary:', error)
    }
  }
  
  // Get stored itineraries
  private getStoredItineraries(): { [key: string]: ShareableItinerary } {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      return stored ? JSON.parse(stored) : {}
    } catch (error) {
      console.error('Error loading stored itineraries:', error)
      return {}
    }
  }
  
  // Get shareable itinerary by ID
  getShareableItinerary(id: string): ShareableItinerary | null {
    try {
      const stored = this.getStoredItineraries()
      const itinerary = stored[id]
      
      if (!itinerary) return null
      
      // Check if expired
      if (itinerary.expiresAt && new Date() > new Date(itinerary.expiresAt)) {
        return null
      }
      
      return itinerary
    } catch (error) {
      console.error('Error getting shareable itinerary:', error)
      return null
    }
  }
  
  // Get shareable itinerary without incrementing view count
  getShareableItineraryWithoutIncrement(id: string): ShareableItinerary | null {
    return this.getShareableItinerary(id)
  }
  
  // Generate shareable URL
  generateShareableUrl(id: string): string {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://wanderbuddy.com'
    return `${baseUrl}/share/itinerary/${id}`
  }
  
  // Get all shared itineraries for an agent
  getAgentSharedItineraries(agentEmail: string): ShareableItinerary[] {
    try {
      const stored = this.getStoredItineraries()
      return Object.values(stored).filter(
        itinerary => itinerary.agentInfo.email === agentEmail
      )
    } catch (error) {
      console.error('Error getting agent shared itineraries:', error)
      return []
    }
  }
  
  // Delete shareable itinerary
  deleteShareableItinerary(id: string): boolean {
    try {
      const stored = this.getStoredItineraries()
      if (stored[id]) {
        delete stored[id]
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(stored))
        return true
      }
      return false
    } catch (error) {
      console.error('Error deleting shareable itinerary:', error)
      return false
    }
  }
  
  // Update sharing settings
  updateSharingSettings(id: string, settings: { isPublic?: boolean; expiresAt?: Date }): boolean {
    try {
      const stored = this.getStoredItineraries()
      const itinerary = stored[id]
      
      if (!itinerary) return false
      
      if (settings.isPublic !== undefined) {
        itinerary.isPublic = settings.isPublic
      }
      if (settings.expiresAt !== undefined) {
        itinerary.expiresAt = settings.expiresAt
      }
      
      this.saveShareableItinerary(itinerary)
      return true
    } catch (error) {
      console.error('Error updating sharing settings:', error)
      return false
    }
  }
  
  // Increment view count for analytics
  incrementViewCount(id: string): boolean {
    try {
      const stored = this.getStoredItineraries()
      const itinerary = stored[id]
      
      if (!itinerary) return false
      
      itinerary.viewCount += 1
      itinerary.lastViewedAt = new Date()
      this.saveShareableItinerary(itinerary)
      return true
    } catch (error) {
      console.error('Error incrementing view count:', error)
      return false
    }
  }
}

// Export singleton instance
export const itineraryShareService = new ItineraryShareService()
export default itineraryShareService