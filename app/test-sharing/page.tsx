'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import itineraryShareService from '../../services/itineraryShareService'
import { DayItinerary, TravelPlan, Customer } from '../../types'

export default function TestSharingPage() {
  const router = useRouter()
  const [generatedId, setGeneratedId] = useState<string | null>(null)

  const generateTestItinerary = () => {
    // Sample travel plan
    const travelPlan: TravelPlan = {
      id: 'trip-001',
      destination: 'Paris, France',
      duration: 3,
      totalCost: 2500,
      dayItineraries: [],
      createdAt: new Date()
    }

    // Sample day itineraries
    const dayItineraries: DayItinerary[] = [
      {
        id: '1',
        day: 1,
        date: 'March 15, 2024',
        totalCost: 350,
        items: [
          {
            id: '1-1',
            day: 1,
            title: 'Louvre Museum',
            description: 'Visit the world\'s largest art museum and see the Mona Lisa',
            time: '9:00 AM - 12:00 PM',
            location: '1st Arrondissement, Paris',
            cost: '$25',
            type: 'activity' as const,
            coordinates: { longitude: 2.3376, latitude: 48.8606 }
          },
          {
            id: '1-2',
            day: 1,
            title: 'Seine River Cruise',
            description: 'Scenic boat tour along the Seine with views of Notre Dame',
            time: '2:00 PM - 3:30 PM',
            location: 'Port de la Bourdonnais',
            cost: '$18',
            type: 'activity' as const,
            coordinates: { longitude: 2.2945, latitude: 48.8584 }
          },
          {
            id: '1-3',
            day: 1,
            title: 'Dinner at Le Comptoir du Relais',
            description: 'Traditional French bistro experience in Saint-Germain',
            time: '7:30 PM',
            location: '6th Arrondissement, Paris',
            cost: '$85',
            type: 'restaurant' as const,
            coordinates: { longitude: 2.3397, latitude: 48.8534 }
          }
        ],
        isCollapsed: false
      },
      {
        id: '2',
        day: 2,
        date: 'March 16, 2024',
        totalCost: 420,
        items: [
          {
            id: '2-1',
            day: 2,
            title: 'Eiffel Tower',
            description: 'Visit the iconic symbol of Paris and take elevator to the top',
            time: '10:00 AM - 12:00 PM',
            location: 'Champ de Mars, Paris',
            cost: '$30',
            type: 'activity' as const,
            coordinates: { longitude: 2.2945, latitude: 48.8584 }
          },
          {
            id: '2-2',
            day: 2,
            title: 'Arc de Triomphe',
            description: 'Climb the famous monument and walk down Champs-Élysées',
            time: '2:30 PM - 4:00 PM',
            location: 'Place Charles de Gaulle, Paris',
            cost: '$15',
            type: 'activity' as const,
            coordinates: { longitude: 2.2950, latitude: 48.8738 }
          },
          {
            id: '2-3',
            day: 2,
            title: 'Dinner at L\'Ami Jean',
            description: 'Modern Basque cuisine in a cozy Parisian setting',
            time: '8:00 PM',
            location: '7th Arrondissement, Paris',
            cost: '$95',
            type: 'restaurant' as const,
            coordinates: { longitude: 2.3016, latitude: 48.8566 }
          }
        ],
        isCollapsed: false
      }
    ]

    // Sample customer
    const customer: Customer = {
      id: 1,
      name: 'Sarah & Mike Johnson',
      email: 'sarah.johnson@email.com',
      location: 'New York, NY',
      preferences: ['Cultural Sites', 'Fine Dining', 'Photography'],
      totalSpent: '$8,500',
      trips: 3,
      rating: 5,
      lastTrip: 'Tuscany, Italy',
      joined: '2023-06-15'
    }

    // Sample agent info
    const agentInfo = {
      agencyName: 'Elite Travel Solutions',
      agentName: 'Emma Rodriguez',
      email: 'emma@elitetravelsolutions.com',
      phone: '+1 (555) 123-4567'
    }

    // Generate the shareable itinerary
    const sharedItinerary = itineraryShareService.generateShareableItinerary(
      travelPlan,
      dayItineraries,
      customer,
      agentInfo
    )

    const shareableUrl = itineraryShareService.generateShareableUrl(sharedItinerary.id)
    setGeneratedId(sharedItinerary.id)
    
    console.log('Generated shareable itinerary:', sharedItinerary)
    console.log('Shareable URL:', shareableUrl)
  }

  const viewSharedItinerary = () => {
    if (generatedId) {
      const shareableUrl = itineraryShareService.generateShareableUrl(generatedId)
      window.open(shareableUrl, '_blank')
    }
  }

  const copyShareableLink = () => {
    if (generatedId) {
      const shareableUrl = itineraryShareService.generateShareableUrl(generatedId)
      navigator.clipboard.writeText(shareableUrl)
      alert('Shareable link copied to clipboard!')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Test Sharing Functionality</h1>
          
          <div className="space-y-4">
            <button
              onClick={generateTestItinerary}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Generate Test Itinerary
            </button>
            
            {generatedId && (
              <div className="space-y-3">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-semibold">✅ Shareable itinerary generated!</p>
                  <p className="text-green-700 text-sm mt-1">ID: {generatedId}</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={viewSharedItinerary}
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    View Shared Page
                  </button>
                  <button
                    onClick={copyShareableLink}
                    className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Copy Link
                  </button>
                </div>
              </div>
            )}
          </div>
          
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Test Instructions:</h3>
            <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
              <li>Click "Generate Test Itinerary" to create sample data</li>
              <li>Click "View Shared Page" to open the customer-facing view</li>
              <li>Test all features: feedback, contact, sharing, mobile responsive</li>
              <li>Copy the link and open in incognito to simulate customer view</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}