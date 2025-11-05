'use client'

import { useEffect, useState } from 'react'
import Map, { Marker, Popup } from 'react-map-gl/maplibre'
import MapPin from 'lucide-react/dist/esm/icons/map-pin';
import Plane from 'lucide-react/dist/esm/icons/plane';
import Hotel from 'lucide-react/dist/esm/icons/hotel';
import Users from 'lucide-react/dist/esm/icons/users';
import DollarSign from 'lucide-react/dist/esm/icons/dollar-sign';
import 'maplibre-gl/dist/maplibre-gl.css'
import { ItineraryItem } from '../types'

interface MapComponentProps {
  items: ItineraryItem[]
  dayNumber: number
  isModal?: boolean
}

const MapComponent = ({ items, dayNumber, isModal = false }: MapComponentProps) => {
  const [selectedMarker, setSelectedMarker] = useState<string | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  // Filter items that have coordinates
  const itemsWithCoordinates = items.filter(item => item.coordinates)

  // Calculate map center based on items
  const getMapCenter = () => {
    if (itemsWithCoordinates.length === 0) {
      return { longitude: -74.006, latitude: 40.7128 } // Default to NYC
    }
    
    const avgLng = itemsWithCoordinates.reduce((sum, item) => sum + item.coordinates!.longitude, 0) / itemsWithCoordinates.length
    const avgLat = itemsWithCoordinates.reduce((sum, item) => sum + item.coordinates!.latitude, 0) / itemsWithCoordinates.length
    
    return { longitude: avgLng, latitude: avgLat }
  }

  // Get appropriate zoom level based on spread of coordinates
  const getZoomLevel = () => {
    if (itemsWithCoordinates.length <= 1) return 12
    
    const lngs = itemsWithCoordinates.map(item => item.coordinates!.longitude)
    const lats = itemsWithCoordinates.map(item => item.coordinates!.latitude)
    
    const lngSpread = Math.max(...lngs) - Math.min(...lngs)
    const latSpread = Math.max(...lats) - Math.min(...lats)
    const maxSpread = Math.max(lngSpread, latSpread)
    
    if (maxSpread > 10) return 6
    if (maxSpread > 5) return 8
    if (maxSpread > 1) return 10
    return 12
  }

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case 'flight': return <Plane className="h-4 w-4" />
      case 'hotel': return <Hotel className="h-4 w-4" />
      case 'activity': return <Users className="h-4 w-4" />
      case 'restaurant': return <DollarSign className="h-4 w-4" />
      default: return <MapPin className="h-4 w-4" />
    }
  }

  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'flight': return 'bg-blue-500'
      case 'hotel': return 'bg-green-500'
      case 'activity': return 'bg-purple-500'
      case 'restaurant': return 'bg-orange-500'
      default: return 'bg-gray-500'
    }
  }

  if (itemsWithCoordinates.length === 0) {
    return (
      <div className="bg-gray-50 rounded-lg p-6 text-center">
        <MapPin className="h-8 w-8 text-gray-400 mx-auto mb-2" />
        <p className="text-gray-600 text-sm">No locations available for Day {dayNumber}</p>
        <p className="text-gray-500 text-xs mt-1">Locations will appear here when coordinates are available</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg overflow-hidden border border-primary-200">
      <div className="p-3 bg-primary-50 border-b border-primary-200">
        <h4 className="font-semibold text-adventure-800 flex items-center">
          <MapPin className="h-4 w-4 mr-2 text-primary-600" />
          Day {dayNumber} Locations ({itemsWithCoordinates.length})
        </h4>
      </div>
      
      <div className={`relative ${isModal ? 'h-96' : 'h-64'}`}>
        <Map
          initialViewState={{
            ...getMapCenter(),
            zoom: getZoomLevel()
          }}
          style={{ width: '100%', height: '100%' }}
          mapStyle="https://api.maptiler.com/maps/streets/style.json?key=get_your_own_OpIi9ZULNHzrESv6T2vL"
          onLoad={() => setMapLoaded(true)}
        >
          {mapLoaded && itemsWithCoordinates.map((item, index) => (
            <Marker
              key={item.id}
              longitude={item.coordinates!.longitude}
              latitude={item.coordinates!.latitude}
              anchor="bottom"
            >
              <div
                className={`${getMarkerColor(item.type)} text-white p-2 rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform relative`}
                onClick={() => setSelectedMarker(selectedMarker === item.id ? null : item.id)}
              >
                {getMarkerIcon(item.type)}
                <div className="absolute -top-1 -right-1 bg-white text-xs text-gray-800 rounded-full w-5 h-5 flex items-center justify-center font-bold shadow">
                  {index + 1}
                </div>
              </div>
            </Marker>
          ))}

          {selectedMarker && (
            <Popup
              longitude={itemsWithCoordinates.find(item => item.id === selectedMarker)!.coordinates!.longitude}
              latitude={itemsWithCoordinates.find(item => item.id === selectedMarker)!.coordinates!.latitude}
              anchor="top"
              onClose={() => setSelectedMarker(null)}
              closeButton={true}
              closeOnClick={false}
            >
              {(() => {
                const item = itemsWithCoordinates.find(item => item.id === selectedMarker)!
                return (
                  <div className="p-3 max-w-xs">
                    <div className="flex items-center mb-2">
                      <div className={`${getMarkerColor(item.type)} text-white p-1 rounded mr-2`}>
                        {getMarkerIcon(item.type)}
                      </div>
                      <h5 className="font-semibold text-sm">{item.title}</h5>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{item.description}</p>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{item.time}</span>
                      <span className="font-medium text-primary-600">{item.cost}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      📍 {item.location}
                    </div>
                  </div>
                )
              })()}
            </Popup>
          )}
        </Map>
      </div>
      
      {/* Legend */}
      <div className="p-3 bg-gray-50 border-t border-gray-200">
        <div className="flex flex-wrap gap-3 text-xs">
          {['flight', 'hotel', 'activity', 'restaurant'].map(type => {
            const hasType = itemsWithCoordinates.some(item => item.type === type)
            if (!hasType) return null
            
            return (
              <div key={type} className="flex items-center">
                <div className={`${getMarkerColor(type)} text-white p-1 rounded mr-1`}>
                  {getMarkerIcon(type)}
                </div>
                <span className="capitalize text-gray-600">{type}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default MapComponent
