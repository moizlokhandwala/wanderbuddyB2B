'use client';

import React from 'react';
import { AgentProvider, useAgent } from '@/contexts/AgentContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  { name: 'AI Chat', href: '/dashboard/chat', icon: MessageCircle },
  { name: 'My Customers', href: '/dashboard/customers', icon: Users },
  { name: 'My Vendors', href: '/dashboard/vendors', icon: Building },
  { name: 'My Itineraries', href: '/dashboard/itineraries', icon: Map },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Profile', href: '/dashboard/profile', icon: User },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

function DashboardSidebar() {
  const { user, logout } = useAgent();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const agentProfile = user?.profile as any;

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col h-full">
      {/* Logo and Agency Info */}
      <div className="p-6 border-b">
        <div className="flex items-center space-x-2 mb-4">
          <Plane className="h-8 w-8 text-primary-600" />
          <span className="text-xl font-bold text-gray-900">WanderBuddy</span>
        </div>
        {agentProfile && (
          <div className="text-sm">
            <p className="font-medium text-gray-900 truncate">{agentProfile.agencyName}</p>
            <p className="text-gray-600 truncate">{agentProfile.agentName}</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link 
                  href={item.href} 
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-primary-100 text-primary-700 border-r-2 border-primary-600' 
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon className={`h-5 w-5 mr-3 ${isActive ? 'text-primary-600' : 'text-gray-500'}`} />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile and Logout */}
      <div className="p-4 border-t">
        <div className="flex items-center space-x-3 mb-4">
          <img
            src={user?.avatarUrl || "https://ui-avatars.com/api/?name=" + encodeURIComponent(agentProfile?.agentName || "Agent")}
            alt={agentProfile?.agentName || "Agent"}
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {agentProfile?.agentName || "Agent"}
            </p>
            <p className="text-xs text-gray-500 truncate">Travel Agent</p>
          </div>
        </div>
        
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <LogOut className="h-4 w-4 mr-3 text-gray-500" />
          Sign Out
        </button>
      </div>
    </div>
  );
}

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAgent();
  const router = useRouter();

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <DashboardSidebar />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AgentProvider>
      <DashboardContent>
        {children}
      </DashboardContent>
    </AgentProvider>
  );
}
