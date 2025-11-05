import { ItineraryItem, DayItinerary, TravelPlan } from '../types'
import { getDestination } from './destinations'

// Mock itinerary templates for different destinations
export const itineraryTemplates: { [destination: string]: Omit<ItineraryItem, 'id'>[] } = {
  'Paris': [
    {
      day: 1,
      title: 'Arrival in Paris',
      description: 'Check into hotel and explore the city center',
      time: '2:00 PM',
      location: 'City Center',
      cost: '$150',
      type: 'hotel',
      coordinates: { longitude: 2.3522, latitude: 48.8566 }
    },
    {
      day: 1,
      title: 'Welcome Dinner',
      description: 'Traditional French cuisine at a bistro',
      time: '7:00 PM',
      location: 'Latin Quarter',
      cost: '$80',
      type: 'restaurant',
      coordinates: { longitude: 2.3444, latitude: 48.8503 }
    },
    {
      day: 2,
      title: 'Eiffel Tower Visit',
      description: 'Iconic tower with panoramic city views',
      time: '9:00 AM',
      location: 'Eiffel Tower',
      cost: '$25',
      type: 'activity',
      coordinates: { longitude: 2.2945, latitude: 48.8584 }
    },
    {
      day: 2,
      title: 'Louvre Museum',
      description: 'World-famous art museum and Mona Lisa',
      time: '2:00 PM',
      location: 'Louvre Museum',
      cost: '$17',
      type: 'activity',
      coordinates: { longitude: 2.3376, latitude: 48.8606 }
    },
    {
      day: 3,
      title: 'Montmartre & Sacré-Cœur',
      description: 'Artistic district and beautiful basilica',
      time: '10:00 AM',
      location: 'Montmartre',
      cost: '$15',
      type: 'activity',
      coordinates: { longitude: 2.3431, latitude: 48.8867 }
    },
    {
      day: 3,
      title: 'Departure',
      description: 'Flight back home',
      time: '6:00 PM',
      location: 'Airport',
      cost: '$350',
      type: 'flight',
      coordinates: { longitude: 2.5479, latitude: 49.0097 }
    }
  ],
  'Tokyo': [
    {
      day: 1,
      title: 'Arrival in Tokyo',
      description: 'Check into hotel in Shibuya district',
      time: '3:00 PM',
      location: 'Shibuya',
      cost: '$200',
      type: 'hotel',
      coordinates: { longitude: 139.7016, latitude: 35.6598 }
    },
    {
      day: 1,
      title: 'Shibuya Crossing Experience',
      description: 'Famous scramble crossing and shopping',
      time: '5:00 PM',
      location: 'Shibuya',
      cost: '$50',
      type: 'activity',
      coordinates: { longitude: 139.7016, latitude: 35.6598 }
    },
    {
      day: 2,
      title: 'Senso-ji Temple',
      description: 'Ancient Buddhist temple in Asakusa',
      time: '9:00 AM',
      location: 'Asakusa',
      cost: '$0',
      type: 'activity',
      coordinates: { longitude: 139.7967, latitude: 35.7148 }
    },
    {
      day: 2,
      title: 'Tsukiji Fish Market',
      description: 'Fresh sushi breakfast at the famous market',
      time: '11:00 AM',
      location: 'Tsukiji',
      cost: '$40',
      type: 'restaurant',
      coordinates: { longitude: 139.7717, latitude: 35.6654 }
    },
    {
      day: 3,
      title: 'Harajuku Fashion District',
      description: 'Trendy fashion and youth culture',
      time: '10:00 AM',
      location: 'Harajuku',
      cost: '$30',
      type: 'activity',
      coordinates: { longitude: 139.7026, latitude: 35.6702 }
    },
    {
      day: 3,
      title: 'Departure',
      description: 'Flight back home',
      time: '7:00 PM',
      location: 'Airport',
      cost: '$450',
      type: 'flight',
      coordinates: { longitude: 140.3929, latitude: 35.7720 }
    }
  ],
  'London': [
    {
      day: 1,
      title: 'Arrival in London',
      description: 'Check into hotel near Westminster',
      time: '1:00 PM',
      location: 'Westminster',
      cost: '$180',
      type: 'hotel',
      coordinates: { longitude: -0.1419, latitude: 51.4994 }
    },
    {
      day: 1,
      title: 'Big Ben & Parliament',
      description: 'Iconic clock tower and Houses of Parliament',
      time: '3:00 PM',
      location: 'Westminster',
      cost: '$20',
      type: 'activity',
      coordinates: { longitude: -0.1419, latitude: 51.4994 }
    },
    {
      day: 2,
      title: 'Tower of London',
      description: 'Historic castle and Crown Jewels',
      time: '9:00 AM',
      location: 'Tower Bridge',
      cost: '$30',
      type: 'activity',
      coordinates: { longitude: -0.0759, latitude: 51.5055 }
    },
    {
      day: 2,
      title: 'British Museum',
      description: 'World-class museum with ancient artifacts',
      time: '2:00 PM',
      location: 'Museum District',
      cost: '$0',
      type: 'activity',
      coordinates: { longitude: -0.1759, latitude: 51.5194 }
    },
    {
      day: 3,
      title: 'Covent Garden Market',
      description: 'Shopping and street performances',
      time: '10:00 AM',
      location: 'Covent Garden',
      cost: '$25',
      type: 'activity',
      coordinates: { longitude: -0.1243, latitude: 51.5118 }
    },
    {
      day: 3,
      title: 'Departure',
      description: 'Flight back home',
      time: '5:00 PM',
      location: 'Airport',
      cost: '$320',
      type: 'flight',
      coordinates: { longitude: -0.4543, latitude: 51.4700 }
    }
  ]
}

// Generate a complete travel plan for a destination
export const generateMockItinerary = (destination: string, duration: number = 3): TravelPlan => {
  const template = itineraryTemplates[destination] || itineraryTemplates['Paris']
  const destinationData = getDestination(destination)
  
  // Generate items with unique IDs
  const items: ItineraryItem[] = template
    .filter(item => item.day <= duration)
    .map((item, index) => ({
      ...item,
      id: `${destination.toLowerCase()}-${item.day}-${index}`,
      coordinates: item.coordinates || destinationData?.coordinates
    }))

  // Group items by day
  const dayGroups = items.reduce((acc, item) => {
    if (!acc[item.day]) {
      acc[item.day] = []
    }
    acc[item.day].push(item)
    return acc
  }, {} as Record<number, ItineraryItem[]>)

  // Convert to DayItinerary format
  const dayItineraries: DayItinerary[] = Object.entries(dayGroups).map(([day, dayItems]) => {
    const dayNum = parseInt(day)
    const totalCost = dayItems.reduce((sum, item) => {
      const cost = parseFloat(item.cost.replace('$', '')) || 0
      return sum + cost
    }, 0)
    
    const date = new Date()
    date.setDate(date.getDate() + dayNum - 1)
    
    return {
      day: dayNum,
      date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      items: dayItems,
      totalCost,
      isCollapsed: false
    }
  })

  const totalCost = dayItineraries.reduce((sum, day) => sum + day.totalCost, 0)

  return {
    id: `plan-${destination.toLowerCase()}-${Date.now()}`,
    destination,
    duration,
    totalCost,
    dayItineraries,
    createdAt: new Date()
  }
}

// Get available destinations for itinerary generation
export const getAvailableDestinations = (): string[] => {
  return Object.keys(itineraryTemplates)
}

// Detect destination from user message
export const detectDestination = (message: string): string => {
  const availableDestinations = getAvailableDestinations()
  const lowerMessage = message.toLowerCase()
  
  for (const destination of availableDestinations) {
    if (lowerMessage.includes(destination.toLowerCase())) {
      return destination
    }
  }
  
  // Default fallback
  return 'Paris'
}
