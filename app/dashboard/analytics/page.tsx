'use client';

import { useAgent } from '@/contexts/AgentContext';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Calendar,
  Globe,
  ArrowUp,
  ArrowDown,
  Filter,
  Download
} from 'lucide-react';

export default function AnalyticsPage() {
  const { user } = useAgent();

  // Mock analytics data
  const stats = {
    totalRevenue: 318400,
    revenueGrowth: 12.5,
    totalClients: 47,
    clientGrowth: 8.3,
    totalBookings: 156,
    bookingGrowth: -2.1,
    avgCommission: 2042,
    commissionGrowth: 15.7
  };

  const monthlyData = [
    { month: 'Jan', revenue: 28500, bookings: 12, clients: 8 },
    { month: 'Feb', revenue: 32100, bookings: 15, clients: 10 },
    { month: 'Mar', revenue: 29800, bookings: 13, clients: 9 },
    { month: 'Apr', revenue: 45200, bookings: 18, clients: 12 },
    { month: 'May', revenue: 52300, bookings: 21, clients: 15 },
    { month: 'Jun', revenue: 48900, bookings: 19, clients: 13 }
  ];

  const topDestinations = [
    { destination: 'Bali, Indonesia', bookings: 23, revenue: 89500 },
    { destination: 'Tokyo, Japan', bookings: 18, revenue: 76200 },
    { destination: 'Paris, France', bookings: 15, revenue: 62800 },
    { destination: 'New York, USA', bookings: 12, revenue: 45600 },
    { destination: 'Dubai, UAE', bookings: 10, revenue: 38900 }
  ];

  const clientSegments = [
    { segment: 'Business Travelers', count: 18, percentage: 38.3, color: 'bg-blue-500' },
    { segment: 'Luxury Leisure', count: 14, percentage: 29.8, color: 'bg-purple-500' },
    { segment: 'Family Vacation', count: 10, percentage: 21.3, color: 'bg-green-500' },
    { segment: 'Adventure Tours', count: 5, percentage: 10.6, color: 'bg-orange-500' }
  ];

  const renderGrowthIndicator = (growth: number) => {
    const isPositive = growth > 0;
    return (
      <div className={`flex items-center space-x-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
        <span className="text-sm font-medium">{Math.abs(growth)}%</span>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
              <p className="text-gray-600 mt-1">Track your business performance and insights</p>
            </div>
            
            <div className="flex space-x-3">
              <button className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </button>
              <button className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* KPI Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">${stats.totalRevenue.toLocaleString()}</p>
              </div>
            </div>
            {renderGrowthIndicator(stats.revenueGrowth)}
          </div>
          <div className="text-xs text-gray-500">vs. last quarter</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Clients</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalClients}</p>
              </div>
            </div>
            {renderGrowthIndicator(stats.clientGrowth)}
          </div>
          <div className="text-xs text-gray-500">vs. last quarter</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Bookings</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalBookings}</p>
              </div>
            </div>
            {renderGrowthIndicator(stats.bookingGrowth)}
          </div>
          <div className="text-xs text-gray-500">vs. last quarter</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg Commission</p>
                <p className="text-2xl font-bold text-gray-900">${stats.avgCommission.toLocaleString()}</p>
              </div>
            </div>
            {renderGrowthIndicator(stats.commissionGrowth)}
          </div>
          <div className="text-xs text-gray-500">vs. last quarter</div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-xs bg-primary-100 text-primary-700 rounded-lg">6M</button>
              <button className="px-3 py-1 text-xs text-gray-600 rounded-lg hover:bg-gray-100">1Y</button>
              <button className="px-3 py-1 text-xs text-gray-600 rounded-lg hover:bg-gray-100">All</button>
            </div>
          </div>
          
          {/* Simple Bar Chart */}
          <div className="space-y-4">
            {monthlyData.map((data, index) => (
              <div key={data.month} className="flex items-center space-x-4">
                <div className="w-12 text-sm text-gray-600">{data.month}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-8 relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(data.revenue / 60000) * 100}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    className="bg-primary-600 h-8 rounded-full flex items-center justify-end pr-3"
                  >
                    <span className="text-white text-xs font-medium">
                      ${(data.revenue / 1000).toFixed(0)}k
                    </span>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Client Segments */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Client Segments</h3>
          
          <div className="space-y-4">
            {clientSegments.map((segment, index) => (
              <motion.div
                key={segment.segment}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">{segment.segment}</span>
                  <span className="text-sm text-gray-600">{segment.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${segment.percentage}%` }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                    className={`${segment.color} h-2 rounded-full`}
                  ></motion.div>
                </div>
                <div className="text-xs text-gray-500">{segment.percentage}% of total clients</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Destinations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8 bg-white rounded-lg shadow-sm border p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Destinations</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Destination</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Bookings</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Revenue</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Performance</th>
              </tr>
            </thead>
            <tbody>
              {topDestinations.map((destination, index) => (
                <motion.tr
                  key={destination.destination}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <Globe className="h-4 w-4 text-primary-600" />
                      </div>
                      <span className="font-medium text-gray-900">{destination.destination}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{destination.bookings}</td>
                  <td className="py-4 px-4 font-medium text-gray-900">${destination.revenue.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${(destination.revenue / 100000) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
        </div>
      </div>
    </div>
  );
}