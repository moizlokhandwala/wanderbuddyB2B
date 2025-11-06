'use client'

import { motion } from 'framer-motion'
import MapPin from 'lucide-react/dist/esm/icons/map-pin';
import Clock from 'lucide-react/dist/esm/icons/clock';
import DollarSign from 'lucide-react/dist/esm/icons/dollar-sign';
import X from 'lucide-react/dist/esm/icons/x';
import Building from 'lucide-react/dist/esm/icons/building';
import User from 'lucide-react/dist/esm/icons/user';
import Mail from 'lucide-react/dist/esm/icons/mail';
import Phone from 'lucide-react/dist/esm/icons/phone';
import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down';
import ChevronUp from 'lucide-react/dist/esm/icons/chevron-up';
import Menu from 'lucide-react/dist/esm/icons/menu';
import { DndContext, closestCenter } from '@dnd-kit/core'
import DayItinerary from './DayItinerary'
import MapComponent from '../MapComponent'
import ShareItineraryPanel from './ShareItineraryPanel'
import { DayItinerary as DayItineraryType, ItineraryItem, TravelPlan } from '../../types'
import cartService from '../../services/cartService'
import pdfExportService from '../../services/pdfExportService'
import ShoppingCart from 'lucide-react/dist/esm/icons/shopping-cart'
import Send from 'lucide-react/dist/esm/icons/send'
import Download from 'lucide-react/dist/esm/icons/download'
import { useState, useRef } from 'react'
import { useAgent } from '@/contexts/AgentContext'
import { useChatContext } from '@/contexts/ChatContext'

interface ItineraryPanelProps {
  dayItineraries: DayItineraryType[]
  currentTravelPlan: TravelPlan | null
  isClient: boolean
  sensors: any
  onToggleDayCollapse: (dayIndex: number) => void
  onDragEnd: (event: any) => void
  isMapModalOpen: boolean
  selectedDayForMap: DayItineraryType | null
  onMapModalClose: () => void
  onMapModalOpen: (dayItinerary: DayItineraryType) => void
}

export default function ItineraryPanel({
  dayItineraries,
  currentTravelPlan,
  isClient,
  sensors,
  onToggleDayCollapse,
  onDragEnd,
  isMapModalOpen,
  selectedDayForMap,
  onMapModalClose,
  onMapModalOpen
}: ItineraryPanelProps) {
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [addToCartSuccess, setAddToCartSuccess] = useState(false)
  const [isSharePanelOpen, setIsSharePanelOpen] = useState(false)
  const [selectedDayForNav, setSelectedDayForNav] = useState<number | null>(null)
  const [allDaysCollapsed, setAllDaysCollapsed] = useState(false)
  const [showScrollToTop, setShowScrollToTop] = useState(false)
  const dayRefs = useRef<{ [key: number]: HTMLDivElement | null }>({})
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const { user } = useAgent()
  const { selectedCustomer } = useChatContext()
  const agentProfile = user?.profile as any

  const handleAddToCart = async () => {
    if (!currentTravelPlan) return
    
    setIsAddingToCart(true)
    try {
      cartService.addToCart(currentTravelPlan, 1, [])
      setAddToCartSuccess(true)
      setTimeout(() => setAddToCartSuccess(false), 3000) // Reset success message after 3 seconds
    } catch (error) {
      console.error('Error adding to cart:', error)
    } finally {
      setIsAddingToCart(false)
    }
  }

  const scrollToDay = (dayNumber: number) => {
    const dayRef = dayRefs.current[dayNumber]
    if (dayRef) {
      dayRef.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start',
        inline: 'nearest' 
      })
      setSelectedDayForNav(dayNumber)
      // Auto-expand the day if it's collapsed
      const dayIndex = dayItineraries.findIndex(day => day.day === dayNumber)
      if (dayIndex >= 0 && dayItineraries[dayIndex].isCollapsed) {
        onToggleDayCollapse(dayIndex)
      }
    }
  }

  const toggleAllDays = () => {
    const newCollapsedState = !allDaysCollapsed
    setAllDaysCollapsed(newCollapsedState)
    
    // Toggle all days to the new state
    dayItineraries.forEach((_, index) => {
      if (dayItineraries[index].isCollapsed !== newCollapsedState) {
        onToggleDayCollapse(index)
      }
    })
  }

  const scrollToTop = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    setSelectedDayForNav(null)
  }

  const handleExportPDF = async () => {
    if (!currentTravelPlan || !user) return
    
    try {
      await pdfExportService.generatePDF({
        travelPlan: currentTravelPlan,
        dayItineraries,
        customer: selectedCustomer,
        agentInfo: {
          agencyName: agentProfile?.agencyName || 'Travel Agency',
          agentName: agentProfile?.agentName || 'Travel Agent',
          email: user.email,
          phone: agentProfile?.phone
        },
        includeTerms: true,
        includePricing: true
      })
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Failed to generate PDF. Please try again.')
    }
  }

  const isInCart = currentTravelPlan ? cartService.isInCart(currentTravelPlan.id) : false

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'flight': return <MapPin className="h-4 w-4" />
      case 'hotel': return <MapPin className="h-4 w-4" />
      case 'activity': return <MapPin className="h-4 w-4" />
      case 'restaurant': return <DollarSign className="h-4 w-4" />
      default: return <MapPin className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'flight': return 'bg-blue-100 text-blue-600'
      case 'hotel': return 'bg-green-100 text-green-600'
      case 'activity': return 'bg-purple-100 text-purple-600'
      case 'restaurant': return 'bg-orange-100 text-orange-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  return (
    <>
      <div ref={scrollContainerRef} className="p-6 w-full relative">
        {/* Professional Header with Agent & Customer Branding */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-primary-200 mb-6">
          {/* Agent Branding */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <Building className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">
                  {agentProfile?.agencyName || 'Travel Agency'}
                </h3>
                <p className="text-sm text-gray-600">
                  Travel Specialist: {agentProfile?.agentName || 'Professional Agent'}
                </p>
              </div>
            </div>
            <div className="text-right text-sm text-gray-600">
              <div className="flex items-center space-x-1 mb-1">
                <Mail className="h-3 w-3" />
                <span>{user?.email || 'contact@agency.com'}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Phone className="h-3 w-3" />
                <span>{agentProfile?.phone || '+1 (555) 123-4567'}</span>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          {selectedCustomer && (
            <div className="bg-primary-50 rounded-lg p-4 mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <User className="h-4 w-4 text-primary-600" />
                <span className="font-semibold text-primary-800">Prepared for:</span>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-gray-900">{selectedCustomer.name}</h4>
                  <p className="text-sm text-gray-600">{selectedCustomer.email}</p>
                  <p className="text-sm text-gray-600">{selectedCustomer.location}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Travel Preferences:</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedCustomer.preferences.map((pref) => (
                      <span
                        key={pref}
                        className="px-2 py-1 bg-primary-200 text-primary-800 text-xs rounded-full"
                      >
                        {pref}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Itinerary Title */}
          <div className="border-t border-gray-200 pt-4">
            <h2 className="text-2xl font-bold text-adventure-800 mb-2">
              {currentTravelPlan ? `${currentTravelPlan.destination} Itinerary` : 'Travel Itinerary'}
            </h2>
            <div className="flex items-center justify-between">
              <p className="text-adventure-600">
                {currentTravelPlan ? `${currentTravelPlan.duration} day trip` : 'Personalized travel plan'}
                {selectedCustomer && (
                  <span className="ml-2 text-primary-600 font-medium">
                    • Created for {selectedCustomer.name}
                  </span>
                )}
              </p>
              <p className="text-xs text-gray-500">
                Created on {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {dayItineraries.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-12 w-12 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-adventure-800 mb-2">No Itinerary Yet</h3>
            <p className="text-adventure-600">Start chatting to generate your personalized travel plan!</p>
          </div>
        ) : (
          <div className="space-y-6 w-full">
            {isClient ? (
              <DndContext 
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={onDragEnd}
              >
                {/* Summary */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-primary-200 w-full">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-adventure-800">Trip Summary</h3>
                    {currentTravelPlan && (
                      <button
                        onClick={handleAddToCart}
                        disabled={isAddingToCart || isInCart}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isInCart 
                            ? 'bg-green-100 text-green-700 cursor-not-allowed'
                            : addToCartSuccess
                            ? 'bg-green-600 text-white'
                            : 'bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50'
                        }`}
                      >
                        <ShoppingCart className="h-4 w-4" />
                        {isAddingToCart 
                          ? 'Adding...' 
                          : isInCart 
                          ? 'In Cart' 
                          : addToCartSuccess 
                          ? 'Added!' 
                          : 'Add to Cart'
                        }
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-primary-600" />
                      <span className="text-sm text-adventure-700">{dayItineraries.length} Days</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-primary-600" />
                      <span className="text-sm text-adventure-700">
                        ${dayItineraries.reduce((sum, day) => sum + day.totalCost, 0).toFixed(0)} Total
                      </span>
                    </div>
                  </div>
                  {addToCartSuccess && (
                    <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-green-700">
                        ✅ Trip added to cart successfully!
                      </p>
                    </div>
                  )}
                </div>

                {/* Day Navigation Bar */}
                <div className="bg-white rounded-xl p-4 shadow-sm border border-primary-200 w-full">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-adventure-800 flex items-center gap-2">
                      <Menu className="h-4 w-4" />
                      Quick Navigation
                    </h4>
                    <button
                      onClick={toggleAllDays}
                      className="flex items-center gap-1 px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      {allDaysCollapsed ? (
                        <>
                          <ChevronDown className="h-3 w-3" />
                          Expand All
                        </>
                      ) : (
                        <>
                          <ChevronUp className="h-3 w-3" />
                          Collapse All
                        </>
                      )}
                    </button>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {dayItineraries.map((day) => (
                      <button
                        key={day.day}
                        onClick={() => scrollToDay(day.day)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedDayForNav === day.day
                            ? 'bg-primary-600 text-white shadow-md'
                            : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          selectedDayForNav === day.day 
                            ? 'bg-white/20 text-white' 
                            : 'bg-primary-600 text-white'
                        }`}>
                          {day.day}
                        </div>
                        <span>Day {day.day}</span>
                        <span className="text-xs opacity-75">
                          ${day.totalCost.toFixed(0)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Day-wise Itinerary */}
                <div className="space-y-4 w-full">
                  {dayItineraries.map((dayItinerary, dayIndex) => (
                    <div 
                      key={dayItinerary.day}
                      ref={(el) => {
                        dayRefs.current[dayItinerary.day] = el
                      }}
                    >
                      <DayItinerary
                        key={dayItinerary.day}
                        dayItinerary={dayItinerary}
                        dayIndex={dayIndex}
                        sensors={sensors}
                        onToggleCollapse={onToggleDayCollapse}
                        onDragEnd={onDragEnd}
                        onMapClick={onMapModalOpen}
                      />
                    </div>
                  ))}
                </div>
              </DndContext>
            ) : (
              // Fallback for server-side rendering
              <>
                {/* Summary */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-primary-200 w-full">
                  <h3 className="font-semibold text-adventure-800 mb-4">Trip Summary</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-primary-600" />
                      <span className="text-sm text-adventure-700">{dayItineraries.length} Days</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-primary-600" />
                      <span className="text-sm text-adventure-700">
                        ${dayItineraries.reduce((sum, day) => sum + day.totalCost, 0).toFixed(0)} Total
                      </span>
                    </div>
                  </div>
                </div>

                {/* Day-wise Itinerary - Static version */}
                <div className="space-y-4 w-full">
                  {dayItineraries.map((dayItinerary, dayIndex) => (
                    <motion.div
                      key={dayItinerary.day}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: dayIndex * 0.1 }}
                      className="bg-white rounded-xl shadow-sm border border-primary-200 overflow-hidden w-full"
                    >
                      {/* Day Header */}
                      <button
                        onClick={() => onToggleDayCollapse(dayIndex)}
                        className="w-full px-6 py-4 flex items-center justify-between hover:bg-primary-50 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                            {dayItinerary.day}
                          </div>
                          <div className="text-left">
                            <h3 className="font-semibold text-adventure-800">Day {dayItinerary.day}</h3>
                            <p className="text-sm text-adventure-600">{dayItinerary.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-medium text-primary-600">
                            ${dayItinerary.totalCost.toFixed(0)}
                          </span>
                        </div>
                      </button>

                      {/* Day Items - Static */}
                      {!dayItinerary.isCollapsed && (
                        <div className="px-6 pb-6 space-y-4">
                          {dayItinerary.items.map((item: ItineraryItem, itemIndex: number) => (
                            <motion.div
                              key={item.id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: itemIndex * 0.05 }}
                              className="bg-primary-50 rounded-lg p-4 border border-primary-100"
                            >
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  <div className={`p-2 rounded-lg ${getTypeColor(item.type)}`}>
                                    {getTypeIcon(item.type)}
                                  </div>
                                  <div>
                                    <h4 className="font-semibold text-adventure-800">{item.title}</h4>
                                  </div>
                                </div>
                                <span className="text-sm font-medium text-primary-600">{item.cost}</span>
                              </div>
                              
                              <p className="text-adventure-700 mb-3 ml-11">{item.description}</p>
                              
                              <div className="flex items-center justify-between text-sm text-adventure-600 ml-11">
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3" />
                                  <span>{item.time}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <MapPin className="h-3 w-3" />
                                  <span>{item.location}</span>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Professional Footer - Terms & Call to Action */}
        {dayItineraries.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-primary-200 mt-6">
            {/* Call to Action */}
            <div className="border-b border-gray-200 pb-4 mb-4">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Ready to Book This Amazing Trip?</h3>
                  <p className="text-gray-600 text-sm">
                    Contact {agentProfile?.agentName || 'your travel agent'} to secure your reservation
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button 
                    onClick={() => setIsSharePanelOpen(true)}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    📧 Share with Customer
                  </button>
                  <button 
                    onClick={handleExportPDF}
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                  >
                    📄 Download PDF
                  </button>
                  <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
                    📞 Call to Book
                  </button>
                </div>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="text-xs text-gray-500 space-y-1">
              <p className="font-medium text-gray-700 mb-2">Important Information:</p>
              <p>• All prices are subject to availability and may change without notice</p>
              <p>• A deposit may be required to secure your booking</p>
              <p>• Cancellation policies vary by supplier and will be provided upon booking</p>
              <p>• Travel insurance is recommended for all international trips</p>
              <p>• Valid passport required for international travel</p>
              
              <div className="mt-3 pt-3 border-t border-gray-200">
                <p className="font-medium text-gray-700">
                  This itinerary was prepared by {agentProfile?.agencyName || 'Professional Travel Agency'}
                </p>
                <p>
                  For questions or modifications, contact {agentProfile?.agentName || 'your agent'} at{' '}
                  <span className="text-primary-600">{user?.email}</span>
                </p>
                <p className="mt-1">
                  © {new Date().getFullYear()} {agentProfile?.agencyName || 'Travel Agency'}. 
                  All rights reserved.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Map Modal */}
      {isMapModalOpen && selectedDayForMap && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-bold">Day {selectedDayForMap.day}</span>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-adventure-800">{selectedDayForMap.date}</h2>
                  <p className="text-sm text-adventure-600">
                    {selectedDayForMap.items.length} activities • ${selectedDayForMap.totalCost}
                  </p>
                </div>
              </div>
              <button
                onClick={onMapModalClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="h-6 w-6 text-gray-600" />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="flex-1 p-6">
              <MapComponent 
                items={selectedDayForMap.items} 
                dayNumber={selectedDayForMap.day}
                isModal={true}
              />
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Floating Scroll to Top Button */}
      {dayItineraries.length > 3 && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-6 bg-primary-600 text-white p-3 rounded-full shadow-lg hover:bg-primary-700 transition-all duration-200 z-40 hover:scale-110"
          title="Scroll to top"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      )}
      
      {/* Share Panel */}
      <ShareItineraryPanel
        isOpen={isSharePanelOpen}
        onClose={() => setIsSharePanelOpen(false)}
        travelPlan={currentTravelPlan}
        dayItineraries={dayItineraries}
        customer={selectedCustomer}
      />
    </>
  )
}
