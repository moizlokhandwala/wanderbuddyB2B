'use client';

import React, { useState } from 'react';
import { AgentProvider } from '@/contexts/AgentContext';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Header from '@/components/dashboard/Header';
import LayoutDashboard from 'lucide-react/dist/esm/icons/layout-dashboard';
import Users from 'lucide-react/dist/esm/icons/users';
import Building from 'lucide-react/dist/esm/icons/building';
import Map from 'lucide-react/dist/esm/icons/map';
import MessageCircle from 'lucide-react/dist/esm/icons/message-circle';
import BarChart3 from 'lucide-react/dist/esm/icons/bar-chart-3';
import Settings from 'lucide-react/dist/esm/icons/settings';
import LogOut from 'lucide-react/dist/esm/icons/log-out';
import User from 'lucide-react/dist/esm/icons/user';
import Plane from 'lucide-react/dist/esm/icons/plane';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Trip Planning', href: '/dashboard/chat', icon: MessageCircle },
  { name: 'My Customers', href: '/dashboard/customers', icon: Users },
  { name: 'My Vendors', href: '/dashboard/vendors', icon: Building },
  { name: 'Trip Library', href: '/dashboard/itineraries', icon: Map },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
];

function DashboardSidebar() {
  const { agent, logout } = useAuth();
  const pathname = usePathname();

  const handleLogout = async () => {
    console.log('🎬 DEMO: Logout clicked');
    logout();
  };

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col h-full">
      {/* Logo and Company */}
      <div className="p-4 border-b">
        <div className="flex items-center space-x-2 mb-1">
          <Plane className="h-6 w-6 text-primary-600" />
          <span className="text-xl font-bold text-gray-900">WanderBuddy</span>
        </div>
        {agent?.companyName && (
          <div className="text-sm text-gray-600 truncate" title={agent.companyName}>
            {agent.companyName}
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-500'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon
                className={`mr-3 h-5 w-5 ${
                  isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'
                }`}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* User Profile & Logout */}
      <div className="p-4 border-t">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-primary-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {agent?.agentName || 'Agent'}
            </p>
            <p className="text-xs text-gray-500 truncate">{agent?.email || 'demo@wanderbuddy.com'}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md transition-colors"
        >
          <LogOut className="mr-3 h-4 w-4" />
          Sign out
        </button>
      </div>
    </div>
  );
}

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { agent } = useAuth();
  const [mounted, setMounted] = useState(false);

  // Ensure component is mounted on client side
  React.useEffect(() => {
    console.log('Dashboard: Loading for agent:', agent?.agentName);
    setMounted(true);
  }, [agent]);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  console.log('🎬 DEMO Dashboard Layout: Rendering');
  
  return (
    <AgentProvider>
      <DashboardContent>
        {children}
      </DashboardContent>
    </AgentProvider>
  );
}