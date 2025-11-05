import { Destination } from '../types'

// Destination data with real coordinates for major cities
export const destinations: { [key: string]: Destination } = {
  'Paris': {
    name: 'Paris',
    country: 'France',
    coordinates: { longitude: 2.3522, latitude: 48.8566 },
    locations: {
      'City Center': { longitude: 2.3522, latitude: 48.8566 },
      'Downtown': { longitude: 2.3488, latitude: 48.8534 },
      'Historic District': { longitude: 2.3499, latitude: 48.8567 },
      'Museum District': { longitude: 2.3376, latitude: 48.8606 },
      'Eiffel Tower': { longitude: 2.2945, latitude: 48.8584 },
      'Louvre Museum': { longitude: 2.3376, latitude: 48.8606 },
      'Notre-Dame': { longitude: 2.3499, latitude: 48.8530 },
      'Champs-Élysées': { longitude: 2.3078, latitude: 48.8698 },
      'Montmartre': { longitude: 2.3431, latitude: 48.8867 },
      'Latin Quarter': { longitude: 2.3444, latitude: 48.8503 },
      'Airport': { longitude: 2.5479, latitude: 49.0097 }
    }
  },
  'Tokyo': {
    name: 'Tokyo',
    country: 'Japan',
    coordinates: { longitude: 139.6917, latitude: 35.6895 },
    locations: {
      'City Center': { longitude: 139.6917, latitude: 35.6895 },
      'Downtown': { longitude: 139.7640, latitude: 35.6762 },
      'Historic District': { longitude: 139.7967, latitude: 35.7148 },
      'Museum District': { longitude: 139.7717, latitude: 35.7148 },
      'Shibuya': { longitude: 139.7016, latitude: 35.6598 },
      'Shinjuku': { longitude: 139.7006, latitude: 35.6896 },
      'Asakusa': { longitude: 139.7967, latitude: 35.7148 },
      'Ginza': { longitude: 139.7671, latitude: 35.6735 },
      'Harajuku': { longitude: 139.7026, latitude: 35.6702 },
      'Tsukiji': { longitude: 139.7717, latitude: 35.6654 },
      'Airport': { longitude: 140.3929, latitude: 35.7720 }
    }
  },
  'London': {
    name: 'London',
    country: 'United Kingdom',
    coordinates: { longitude: -0.1276, latitude: 51.5074 },
    locations: {
      'City Center': { longitude: -0.1276, latitude: 51.5074 },
      'Downtown': { longitude: -0.1419, latitude: 51.5014 },
      'Historic District': { longitude: -0.0759, latitude: 51.5155 },
      'Museum District': { longitude: -0.1759, latitude: 51.5194 },
      'Westminster': { longitude: -0.1419, latitude: 51.4994 },
      'Covent Garden': { longitude: -0.1243, latitude: 51.5118 },
      'Tower Bridge': { longitude: -0.0759, latitude: 51.5055 },
      'Camden': { longitude: -0.1426, latitude: 51.5390 },
      'Notting Hill': { longitude: -0.2058, latitude: 51.5158 },
      'Greenwich': { longitude: -0.0140, latitude: 51.4769 },
      'Airport': { longitude: -0.4543, latitude: 51.4700 }
    }
  },
  'New York': {
    name: 'New York',
    country: 'United States',
    coordinates: { longitude: -74.0060, latitude: 40.7128 },
    locations: {
      'City Center': { longitude: -74.0060, latitude: 40.7128 },
      'Downtown': { longitude: -74.0134, latitude: 40.7051 },
      'Historic District': { longitude: -74.0134, latitude: 40.7051 },
      'Museum District': { longitude: -73.9632, latitude: 40.7794 },
      'Times Square': { longitude: -73.9857, latitude: 40.7580 },
      'Central Park': { longitude: -73.9654, latitude: 40.7829 },
      'Brooklyn Bridge': { longitude: -73.9969, latitude: 40.7061 },
      'Statue of Liberty': { longitude: -74.0445, latitude: 40.6892 },
      'Empire State Building': { longitude: -73.9857, latitude: 40.7484 },
      'Wall Street': { longitude: -74.0113, latitude: 40.7074 },
      'Airport': { longitude: -73.7781, latitude: 40.6413 }
    }
  },
  'Rome': {
    name: 'Rome',
    country: 'Italy',
    coordinates: { longitude: 12.4964, latitude: 41.9028 },
    locations: {
      'City Center': { longitude: 12.4964, latitude: 41.9028 },
      'Downtown': { longitude: 12.4823, latitude: 41.8955 },
      'Historic District': { longitude: 12.4924, latitude: 41.8902 },
      'Museum District': { longitude: 12.4544, latitude: 41.9065 },
      'Colosseum': { longitude: 12.4924, latitude: 41.8902 },
      'Vatican City': { longitude: 12.4544, latitude: 41.9029 },
      'Trevi Fountain': { longitude: 12.4833, latitude: 41.9009 },
      'Spanish Steps': { longitude: 12.4823, latitude: 41.9058 },
      'Pantheon': { longitude: 12.4768, latitude: 41.8986 },
      'Trastevere': { longitude: 12.4692, latitude: 41.8896 },
      'Airport': { longitude: 12.2389, latitude: 41.8003 }
    }
  }
}

export const getDestination = (name: string): Destination | null => {
  return destinations[name] || null
}

export const getAllDestinations = (): Destination[] => {
  return Object.values(destinations)
}

export const getDestinationNames = (): string[] => {
  return Object.keys(destinations)
}
