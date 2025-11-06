'use client'

import { useEffect, useState, useRef } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  Calendar,
  Mail,
  Phone,
  Building,
  Heart,
  MessageSquare,
  Share2,
  Download,
  Eye,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Menu
} from 'lucide-react'
import itineraryShareService, { ShareableItinerary } from '../../../../services/itineraryShareService'
import MapComponent from '../../../../components/MapComponent'

export default function SharedItineraryPage() {
  const params = useParams()
  const [itinerary, setItinerary] = useState<ShareableItinerary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [feedback, setFeedback] = useState('')
  const [showFeedback, setShowFeedback] = useState(false)
  const [collapsedDays, setCollapsedDays] = useState<Set<number>>(new Set())
  const [allDaysCollapsed, setAllDaysCollapsed] = useState(false)
  const dayRefs = useRef<{ [key: number]: HTMLDivElement | null }>({})
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const loadItinerary = async () => {
      try {
        const id = params.id as string
        const sharedItinerary = itineraryShareService.getShareableItineraryWithoutIncrement(id)
        
        if (!sharedItinerary) {
          setError('This itinerary link has expired or is no longer available.')
          return
        }
        
        // Track view separately to avoid double counting
        itineraryShareService.incrementViewCount(id)
        
        setItinerary(sharedItinerary)
      } catch (err) {
        setError('Failed to load itinerary. Please check the link and try again.')
      } finally {
        setLoading(false)
      }
    }
    
    loadItinerary()
  }, [params.id])

  const toggleDayCollapse = (dayNumber: number) => {
    setCollapsedDays(prev => {
      const newSet = new Set(prev)
      if (newSet.has(dayNumber)) {
        newSet.delete(dayNumber)
      } else {
        newSet.add(dayNumber)
      }
      return newSet
    })
  }

  const scrollToDay = (dayNumber: number) => {
    const dayRef = dayRefs.current[dayNumber]
    if (dayRef) {
      dayRef.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start',
        inline: 'nearest' 
      })
      setSelectedDay(dayNumber)
      // Auto-expand the day if it's collapsed
      if (collapsedDays.has(dayNumber)) {
        toggleDayCollapse(dayNumber)
      }
    }
  }

  const toggleAllDays = () => {
    const newCollapsedState = !allDaysCollapsed
    setAllDaysCollapsed(newCollapsedState)
    
    if (newCollapsedState) {
      // Collapse all days
      const allDayNumbers = itinerary?.dayItineraries.map(day => day.day) || []
      setCollapsedDays(new Set(allDayNumbers))
    } else {
      // Expand all days
      setCollapsedDays(new Set())
    }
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
    setSelectedDay(null)
  }

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${itinerary?.travelPlan.destination} Travel Itinerary`,
          text: `Check out this amazing ${itinerary?.travelPlan.destination} itinerary!`,
          url: window.location.href
        })
      } else {
        await navigator.clipboard.writeText(window.location.href)
        alert('Link copied to clipboard!')
      }
    } catch (error) {
      console.error('Share failed:', error)
    }
  }

  const sendFeedback = () => {
    if (!itinerary || !feedback.trim()) return
    
    const subject = `Feedback on ${itinerary.travelPlan.destination} Itinerary`
    const body = `Hi ${itinerary.agentInfo.agentName},

I've reviewed the ${itinerary.travelPlan.destination} itinerary you shared with me.

My feedback:
${feedback}

Looking forward to hearing from you!

Best regards`
    
    const mailtoUrl = `mailto:${itinerary.agentInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.open(mailtoUrl)
    setShowFeedback(false)
    setFeedback('')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your itinerary...</p>
        </div>
      </div>
    )
  }

  if (error || !itinerary) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ExternalLink className="h-8 w-8 text-red-600" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">Itinerary Not Found</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <button 
            onClick={() => window.close()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    )
  }

  const totalCost = itinerary.dayItineraries.reduce((sum, day) => sum + day.totalCost, 0)

  return (
    <div ref={scrollContainerRef} className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {itinerary.travelPlan.destination} Itinerary
                </h1>
                <p className="text-sm text-gray-600">
                  {itinerary.travelPlan.duration} days • Shared by {itinerary.agentInfo.agentName}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="hidden sm:flex items-center space-x-1 text-xs text-gray-500">
                <Eye className="h-3 w-3" />
                <span>{itinerary.viewCount} views</span>
              </div>
              <button 
                onClick={handleShare}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                title="Share this itinerary"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Agent Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border p-6 mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Building className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="font-bold text-gray-900">{itinerary.agentInfo.agencyName}</h2>
                <p className="text-gray-600">Travel Specialist: {itinerary.agentInfo.agentName}</p>
                <p className="text-sm text-gray-500">
                  Created on {new Date(itinerary.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => setShowFeedback(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Send Feedback</span>
              </button>
              <a 
                href={`mailto:${itinerary.agentInfo.email}`}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Agent</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Customer Info (if available) */}
        {itinerary.customer && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-blue-50 rounded-xl p-6 mb-8 border border-blue-200"
          >
            <h3 className="font-semibold text-blue-900 mb-2">Prepared for:</h3>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold text-blue-900">{itinerary.customer.name}</p>
                <p className="text-blue-700 text-sm">{itinerary.customer.location}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {itinerary.customer.preferences.map((pref) => (
                  <span
                    key={pref}
                    className="px-3 py-1 bg-blue-200 text-blue-800 text-sm rounded-full"
                  >
                    {pref}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Trip Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border p-6 mb-8"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Trip Overview</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{itinerary.travelPlan.duration}</p>
              <p className="text-sm text-gray-600">Days</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <MapPin className="h-6 w-6 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{itinerary.dayItineraries.length}</p>
              <p className="text-sm text-gray-600">Activities</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <DollarSign className="h-6 w-6 text-yellow-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">${totalCost.toFixed(0)}</p>
              <p className="text-sm text-gray-600">Total Est.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Heart className="h-6 w-6 text-red-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{itinerary.travelPlan.destination}</p>
              <p className="text-sm text-gray-600">Destination</p>
            </div>
          </div>
        </motion.div>

        {/* Day Navigation Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-xl shadow-sm border p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <Menu className="h-5 w-5" />
              Quick Navigation
            </h4>
            <button
              onClick={toggleAllDays}
              className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              {allDaysCollapsed ? (
                <>
                  <ChevronDown className="h-4 w-4" />
                  Expand All
                </>
              ) : (
                <>
                  <ChevronUp className="h-4 w-4" />
                  Collapse All
                </>
              )}
            </button>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {itinerary.dayItineraries.map((day) => (
              <button
                key={day.day}
                onClick={() => scrollToDay(day.day)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedDay === day.day
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  selectedDay === day.day 
                    ? 'bg-white/20 text-white' 
                    : 'bg-blue-600 text-white'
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
        </motion.div>

        {/* Daily Itinerary */}
        <div className="space-y-6">
          {itinerary.dayItineraries.map((day, index) => (
            <div 
              key={day.id}
              ref={(el) => {
                dayRefs.current[day.day] = el
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-xl shadow-sm border overflow-hidden"
              >
                {/* Day Header */}
                <div className={`text-white p-6 transition-all ${
                  collapsedDays.has(day.day) 
                    ? 'bg-gradient-to-r from-gray-500 to-gray-600' 
                    : 'bg-gradient-to-r from-blue-600 to-blue-700'
                }`}>
                  <button
                    onClick={() => toggleDayCollapse(day.day)}
                    className="w-full flex items-center justify-between hover:bg-white/10 rounded-lg p-2 -m-2 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                        <span className="font-bold">{day.day}</span>
                      </div>
                      <div className="text-left">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                          Day {day.day}
                          {collapsedDays.has(day.day) && (
                            <span className="text-sm bg-white/20 px-2 py-1 rounded-full">
                              Collapsed
                            </span>
                          )}
                        </h3>
                        <p className="text-blue-100">{day.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <p className="text-2xl font-bold">${day.totalCost.toFixed(0)}</p>
                        <p className="text-blue-100 text-sm">{day.items.length} activities</p>
                      </div>
                      {collapsedDays.has(day.day) ? (
                        <ChevronRight className="h-6 w-6" />
                      ) : (
                        <ChevronDown className="h-6 w-6" />
                      )}
                    </div>
                  </button>
                </div>

                {/* Day Activities */}
                {!collapsedDays.has(day.day) && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="p-6 space-y-4 overflow-hidden"
                  >
                    {day.items.map((item, itemIndex) => (
                  <div key={item.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{item.title}</h4>
                        <span className="text-lg font-bold text-green-600">{item.cost}</span>
                      </div>
                      <p className="text-gray-600 mb-3">{item.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{item.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                    {/* Map for this day */}
                    {day.items.some(item => item.coordinates) && (
                      <div className="mt-6">
                        <MapComponent 
                          items={day.items} 
                          dayNumber={day.day}
                          isModal={false}
                        />
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-8 mt-8 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Book This Trip?</h3>
          <p className="text-blue-100 mb-6">
            Contact {itinerary.agentInfo.agentName} to secure your reservations and start planning your adventure!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={`mailto:${itinerary.agentInfo.email}`}
              className="flex items-center justify-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              <Mail className="h-5 w-5" />
              <span>Email {itinerary.agentInfo.agentName}</span>
            </a>
            {itinerary.agentInfo.phone && (
              <a 
                href={`tel:${itinerary.agentInfo.phone}`}
                className="flex items-center justify-center space-x-2 bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold"
              >
                <Phone className="h-5 w-5" />
                <span>Call {itinerary.agentInfo.phone}</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll to Top Button */}
      {itinerary && itinerary.dayItineraries.length > 3 && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-200 z-40 hover:scale-110"
          title="Scroll to top"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      )}

      {/* Feedback Modal */}
      {showFeedback && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Send Feedback</h3>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Share your thoughts about this itinerary..."
              className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <div className="flex space-x-3 mt-4">
              <button
                onClick={sendFeedback}
                disabled={!feedback.trim()}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Send Feedback
              </button>
              <button
                onClick={() => setShowFeedback(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}