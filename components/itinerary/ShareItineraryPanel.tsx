'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Share2, 
  Copy, 
  Mail, 
  Download, 
  Eye, 
  Calendar,
  Check,
  X,
  ExternalLink
} from 'lucide-react'
import { TravelPlan, DayItinerary, Customer } from '../../types'
import { useAgent } from '@/contexts/AgentContext'
import itineraryShareService, { ShareableItinerary } from '../../services/itineraryShareService'
import pdfExportService from '../../services/pdfExportService'

interface ShareItineraryPanelProps {
  isOpen: boolean
  onClose: () => void
  travelPlan: TravelPlan | null
  dayItineraries: DayItinerary[]
  customer: Customer | null
}

export default function ShareItineraryPanel({
  isOpen,
  onClose,
  travelPlan,
  dayItineraries,
  customer
}: ShareItineraryPanelProps) {
  const [shareableItinerary, setShareableItinerary] = useState<ShareableItinerary | null>(null)
  const [copied, setCopied] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const { user } = useAgent()
  const agentProfile = user?.profile as any

  const generatePDF = async () => {
    if (!travelPlan || !user) return
    
    try {
      await pdfExportService.generatePDF({
        travelPlan,
        dayItineraries,
        customer,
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

  const generateShareableLink = async () => {
    if (!travelPlan || !user) return
    
    setIsGenerating(true)
    try {
      const shareable = itineraryShareService.generateShareableItinerary(
        travelPlan,
        dayItineraries,
        customer,
        {
          agencyName: agentProfile?.agencyName || 'Travel Agency',
          agentName: agentProfile?.agentName || 'Travel Agent',
          email: user.email,
          phone: agentProfile?.phone
        }
      )
      setShareableItinerary(shareable)
    } catch (error) {
      console.error('Error generating shareable link:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = async () => {
    if (!shareableItinerary) return
    
    const url = itineraryShareService.generateShareableUrl(shareableItinerary.id)
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const sendEmail = () => {
    if (!shareableItinerary || !customer) return
    
    const url = itineraryShareService.generateShareableUrl(shareableItinerary.id)
    const subject = `Your ${travelPlan?.destination} Itinerary from ${agentProfile?.agencyName}`
    const body = `Hi ${customer.name},

I'm excited to share your personalized ${travelPlan?.destination} itinerary! 

View your complete travel plan here: ${url}

This itinerary includes:
• ${dayItineraries.length} days of planned activities
• Detailed schedules and locations
• Estimated costs and recommendations

Please review and let me know if you'd like any adjustments. I'm here to make this trip perfect for you!

Best regards,
${agentProfile?.agentName}
${agentProfile?.agencyName}
${user?.email}
${agentProfile?.phone ? `\n${agentProfile.phone}` : ''}`

    const mailtoUrl = `mailto:${customer.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.open(mailtoUrl)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-xl shadow-2xl w-full max-w-md"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <Share2 className="h-5 w-5 text-primary-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Share Itinerary</h2>
              <p className="text-sm text-gray-600">
                {customer ? `Share with ${customer.name}` : 'Share with customer'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!shareableItinerary ? (
            /* Generate Link */
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Share2 className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Create Shareable Link</h3>
              <p className="text-gray-600 text-sm mb-6">
                Generate a secure link that your customer can use to view this itinerary online.
              </p>
              <button
                onClick={generateShareableLink}
                disabled={isGenerating || !travelPlan}
                className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isGenerating ? 'Generating...' : 'Generate Shareable Link'}
              </button>
            </div>
          ) : (
            /* Share Options */
            <div className="space-y-4">
              {/* Link Display */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Shareable Link</span>
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Eye className="h-3 w-3" />
                    <span>{shareableItinerary.viewCount} views</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={itineraryShareService.generateShareableUrl(shareableItinerary.id)}
                    readOnly
                    className="flex-1 text-sm bg-white border border-gray-300 rounded px-3 py-2"
                  />
                  <button
                    onClick={copyToClipboard}
                    className={`px-3 py-2 rounded transition-colors ${
                      copied 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Expiry Info */}
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>
                  Expires on {shareableItinerary.expiresAt ? 
                    new Date(shareableItinerary.expiresAt).toLocaleDateString() : 
                    'Never'
                  }
                </span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 gap-3">
                {customer && (
                  <button
                    onClick={sendEmail}
                    className="flex items-center justify-center space-x-2 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Customer</span>
                  </button>
                )}
                
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => window.open(itineraryShareService.generateShareableUrl(shareableItinerary.id), '_blank')}
                    className="flex items-center justify-center space-x-2 bg-gray-600 text-white py-2 px-3 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Preview</span>
                  </button>
                  
                  <button
                    onClick={generatePDF}
                    className="flex items-center justify-center space-x-2 bg-red-600 text-white py-2 px-3 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>

              {/* Generate New Link */}
              <button
                onClick={() => {
                  setShareableItinerary(null)
                  generateShareableLink()
                }}
                className="w-full text-primary-600 hover:text-primary-700 text-sm font-medium py-2"
              >
                Generate New Link
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}