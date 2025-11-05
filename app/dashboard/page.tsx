'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAgent } from '@/contexts/AgentContext';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Users, 
  Building, 
  TrendingUp, 
  Calendar,
  MessageCircle,
  Settings,
  Search,
  Bell,
  Star,
  DollarSign,
  Map,
  Clock,
  Award,
  Target
} from 'lucide-react';

export default function AgentDashboard() {
  const { user, isAuthenticated, isLoading } = useAgent();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const agentProfile = user.profile as any; // AgentProfile type

  // Navigation handlers
  const handleNewItinerary = () => {
    router.push('/dashboard/chat');
  };

  const handleAddClient = () => {
    router.push('/dashboard/customers');
  };

  const handleAddVendor = () => {
    router.push('/dashboard/vendors');
  };

  const handleAIChat = () => {
    router.push('/dashboard/chat');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <Building className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">
                    {agentProfile.agencyName}
                  </h1>
                  <p className="text-sm text-gray-600">Agent Dashboard</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                <Bell className="h-6 w-6" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                  3
                </span>
              </button>
              <div className="flex items-center space-x-3">
                <img
                  src={user.avatarUrl || "https://ui-avatars.com/api/?name=" + encodeURIComponent(agentProfile.agentName)}
                  alt={agentProfile.agentName}
                  className="w-8 h-8 rounded-full"
                />
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{agentProfile.agentName}</p>
                  <p className="text-xs text-gray-500">Travel Agent</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back, {agentProfile.agentName}! 👋
          </h2>
          <p className="text-gray-600">
            Here's what's happening with your travel business today.
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <span className="text-green-500 text-sm font-medium">+12%</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">24</h3>
            <p className="text-gray-600 text-sm">Active Clients</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Map className="h-6 w-6 text-green-600" />
              </div>
              <span className="text-green-500 text-sm font-medium">+8%</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">12</h3>
            <p className="text-gray-600 text-sm">Itineraries This Month</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
              <span className="text-green-500 text-sm font-medium">+24%</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">$48,500</h3>
            <p className="text-gray-600 text-sm">Revenue This Month</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Star className="h-6 w-6 text-orange-600" />
              </div>
              <span className="text-green-500 text-sm font-medium">+0.2</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">4.8</h3>
            <p className="text-gray-600 text-sm">Client Satisfaction</p>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-6 shadow-sm border mb-8"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={handleNewItinerary}
              className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors group"
            >
              <Plus className="h-8 w-8 text-gray-400 group-hover:text-primary-600 mb-2" />
              <span className="text-sm font-medium text-gray-600 group-hover:text-primary-600">New Itinerary</span>
            </button>
            
            <button 
              onClick={handleAddClient}
              className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors group"
            >
              <Users className="h-8 w-8 text-gray-400 group-hover:text-primary-600 mb-2" />
              <span className="text-sm font-medium text-gray-600 group-hover:text-primary-600">Add Client</span>
            </button>
            
            <button 
              onClick={handleAddVendor}
              className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors group"
            >
              <Building className="h-8 w-8 text-gray-400 group-hover:text-primary-600 mb-2" />
              <span className="text-sm font-medium text-gray-600 group-hover:text-primary-600">Add Vendor</span>
            </button>
            
            <button 
              onClick={handleAIChat}
              className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors group"
            >
              <MessageCircle className="h-8 w-8 text-gray-400 group-hover:text-primary-600 mb-2" />
              <span className="text-sm font-medium text-gray-600 group-hover:text-primary-600">AI Chat</span>
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Itineraries */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-6 shadow-sm border"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Itineraries</h3>
              <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {[
                {
                  id: 1,
                  title: "Romantic Bali Getaway",
                  client: "The Johnsons",
                  status: "Finalized",
                  value: "$8,500",
                  date: "Nov 15-22"
                },
                {
                  id: 2,
                  title: "European Adventure",
                  client: "Sarah Miller",
                  status: "Draft",
                  value: "$12,000",
                  date: "Dec 10-24"
                },
                {
                  id: 3,
                  title: "Tokyo Business Trip",
                  client: "Marcus Corp",
                  status: "Booked",
                  value: "$4,200",
                  date: "Nov 28-30"
                }
              ].map((itinerary) => (
                <div key={itinerary.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{itinerary.title}</h4>
                    <p className="text-sm text-gray-600">{itinerary.client} • {itinerary.date}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      itinerary.status === 'Booked' ? 'bg-green-100 text-green-800' :
                      itinerary.status === 'Finalized' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {itinerary.status}
                    </span>
                    <span className="font-semibold text-gray-900">{itinerary.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Tasks */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl p-6 shadow-sm border"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Upcoming Tasks</h3>
              <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {[
                {
                  id: 1,
                  task: "Follow up with Johnson's visa requirements",
                  time: "2:00 PM Today",
                  priority: "High"
                },
                {
                  id: 2,
                  task: "Send hotel options to Sarah Miller",
                  time: "Tomorrow 10:00 AM",
                  priority: "Medium"
                },
                {
                  id: 3,
                  task: "Confirm Marcus Corp flight bookings",
                  time: "Nov 6, 9:00 AM",
                  priority: "High"
                }
              ].map((task) => (
                <div key={task.id} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    task.priority === 'High' ? 'bg-red-500' : 'bg-yellow-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{task.task}</p>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {task.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Performance Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-white rounded-xl p-6 shadow-sm border"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">This Month's Performance</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Goal Progress</h4>
              <p className="text-2xl font-bold text-blue-600">85%</p>
              <p className="text-sm text-gray-600">Monthly target</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Top Performance</h4>
              <p className="text-2xl font-bold text-green-600">#2</p>
              <p className="text-sm text-gray-600">In your region</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Growth Rate</h4>
              <p className="text-2xl font-bold text-purple-600">+24%</p>
              <p className="text-sm text-gray-600">vs last month</p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
