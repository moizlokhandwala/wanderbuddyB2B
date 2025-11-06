'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Plane from 'lucide-react/dist/esm/icons/plane';
import Building from 'lucide-react/dist/esm/icons/building';
import Users from 'lucide-react/dist/esm/icons/users';
import Star from 'lucide-react/dist/esm/icons/star';
import MessageCircle from 'lucide-react/dist/esm/icons/message-circle';
import Map from 'lucide-react/dist/esm/icons/map';
import Zap from 'lucide-react/dist/esm/icons/zap';
import TrendingUp from 'lucide-react/dist/esm/icons/trending-up';
import Shield from 'lucide-react/dist/esm/icons/shield';
import AuthModalNew from '@/components/AuthModalNew'
import ChatInterface from '@/components/ChatInterface'
import { ChatProvider } from '@/contexts/ChatContext'
import { AgentProvider } from '@/contexts/AgentContext'
import { useAuth } from '@/contexts/AuthContext'
import ErrorBoundary from '@/components/ui/ErrorBoundary'
import { useRouter, useSearchParams } from 'next/navigation'

export default function Home() {
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [showChat, setShowChat] = useState(false)
  const { isAuthenticated, logout, agent } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()

  // Check for redirect parameter and redirect after authentication
  useEffect(() => {
    // Only redirect if there's a specific redirect parameter, don't auto-redirect to dashboard
    if (isAuthenticated && searchParams.get('redirect')) {
      console.log('🎬 DEMO: Redirecting to specific redirect path');
      const redirectPath = searchParams.get('redirect');
      router.push(redirectPath!);
    }
  }, [isAuthenticated, searchParams, router])

  const handleAuthClick = (mode: 'login' | 'register') => {
    console.log('handleAuthClick called with mode:', mode);
    console.log('isAuthenticated:', isAuthenticated);
    
    if (isAuthenticated) {
      // If user is authenticated, redirect to dashboard
      console.log('User is authenticated, redirecting to dashboard');
      router.push('/dashboard');
    } else {
      console.log('User not authenticated, showing auth modal');
      setAuthMode(mode);
      setShowAuth(true);
      console.log('showAuth set to true, authMode set to:', mode);
    }
  };

  const handleLogout = () => {
    logout()
  }

  const handleTryDemo = () => {
    setShowChat(true)
  }

  if (showChat) {
    return (
      <ErrorBoundary>
        <AgentProvider>
          <ChatProvider isUserLoggedIn={isAuthenticated}>
            <ChatInterface onBack={() => setShowChat(false)} />
          </ChatProvider>
        </AgentProvider>
      </ErrorBoundary>
    )
  }

  return (
    <ErrorBoundary>
      <AgentProvider>
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 overflow-hidden">
        {/* Header */}
        <motion.header 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 px-6 py-4"
        >
          <nav className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="flex items-center space-x-2">
              <Plane className="h-8 w-8 text-primary-600" />
              <span className="text-2xl font-bold text-adventure-800">WanderBuddy</span>
              <span className="text-sm bg-primary-100 text-primary-700 px-2 py-1 rounded-full font-medium">
                for Agents
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                      🎬 Demo Mode
                    </span>
                    <span className="text-adventure-600">Welcome, {agent?.agentName || 'Demo Agent'}</span>
                  </div>
                  <button
                    onClick={() => {
                      console.log('🏠 HOME: Dashboard button clicked, isAuthenticated:', isAuthenticated);
                      console.log('🏠 HOME: About to navigate to /dashboard');
                      router.push('/dashboard');
                    }}
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                  >
                    🚀 Go to Dashboard
                  </button>
                  <button
                    onClick={handleLogout}
                    className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleAuthClick('login')}
                    className="px-4 py-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
                  >
                    Agent Login
                  </button>
                  <button
                    onClick={() => handleAuthClick('register')}
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                  >
                    Register Agency
                  </button>
                </>
              )}
            </div>
          </nav>
        </motion.header>

        {/* Main Content */}
        <main className="relative z-10 px-6 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
              
              {/* Left Column - Hero Content */}
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <motion.h1 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-5xl lg:text-6xl font-bold text-adventure-800 leading-tight"
                  >
                    AI-Powered Platform for
                    <span className="text-primary-600 block">Travel Agents</span>
                  </motion.h1>
                  
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-xl text-adventure-600 leading-relaxed max-w-lg"
                  >
                    Create stunning itineraries through conversation. Let AI handle the planning while you focus on delighting your clients with personalized travel experiences.
                  </motion.p>
                </div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <button
                    onClick={() => handleAuthClick('register')}
                    className="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-all duration-300 font-semibold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <Building className="h-5 w-5" />
                    Start Free Trial
                  </button>
                  <button
                    onClick={handleTryDemo}
                    className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-lg hover:bg-primary-50 transition-all duration-300 font-semibold text-lg flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Try Demo
                  </button>
                </motion.div>

                {/* Trust Indicators */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 1.0 }}
                  className="flex items-center gap-6 text-sm text-adventure-600"
                >
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-green-500" />
                    <span>Secure & Compliant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>Industry Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-blue-500" />
                    <span>Proven ROI</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Column - Feature Preview */}
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative"
              >
                {/* Main Feature Card */}
                <div className="bg-white rounded-2xl shadow-2xl p-8 relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                      <MessageCircle className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">AI Chat Assistant</h3>
                      <p className="text-sm text-gray-600">Create itineraries by conversation</p>
                    </div>
                  </div>
                  
                  {/* Chat Preview */}
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-sm text-gray-700">
                        "Plan a 7-day luxury honeymoon to Bali for the Johnsons with a $8,000 budget"
                      </p>
                    </div>
                    <div className="bg-primary-50 rounded-lg p-3 ml-8">
                      <p className="text-sm text-primary-800">
                        ✨ Perfect! I've created a romantic Bali itinerary with private villas, sunset dinners, and spa treatments...
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Feature Cards */}
                <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-4 w-48 z-20">
                  <div className="flex items-center gap-2 mb-2">
                    <Map className="h-5 w-5 text-green-500" />
                    <span className="font-medium text-sm">Live Canvas</span>
                  </div>
                  <p className="text-xs text-gray-600">Visual itinerary updates in real-time</p>
                </div>

                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 w-48 z-20">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-blue-500" />
                    <span className="font-medium text-sm">Client Management</span>
                  </div>
                  <p className="text-xs text-gray-600">Organize customers and preferences</p>
                </div>
              </motion.div>
            </div>
          </div>
        </main>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-adventure-800 mb-4">
                Everything Your Agency Needs
              </h2>
              <p className="text-xl text-adventure-600 max-w-3xl mx-auto">
                From client management to itinerary creation, WanderBuddy streamlines your entire workflow
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: MessageCircle,
                  title: "AI Chat Planning",
                  description: "Create detailed itineraries through natural conversation with our intelligent AI assistant"
                },
                {
                  icon: Users,
                  title: "Client Management", 
                  description: "Store customer preferences, travel history, and build stronger relationships"
                },
                {
                  icon: Building,
                  title: "Vendor Network",
                  description: "Manage your preferred suppliers and integrate them seamlessly into trip plans"
                },
                {
                  icon: Map,
                  title: "Visual Canvas",
                  description: "See itineraries come to life with interactive maps and real-time updates"
                },
                {
                  icon: Star,
                  title: "Professional Sharing",
                  description: "Share branded itineraries via web links or beautifully designed PDFs"
                },
                {
                  icon: Zap,
                  title: "Instant Updates",
                  description: "Make changes through chat and watch your itinerary update automatically"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-adventure-800 mb-2">{feature.title}</h3>
                  <p className="text-adventure-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Auth Modal */}
        {showAuth && (
          <AuthModalNew
            isOpen={showAuth}
            onClose={() => setShowAuth(false)}
            initialMode={authMode}
          />
        )}
        </div>
      </AgentProvider>
    </ErrorBoundary>
  )
}
