'use client';

import React, { useState } from 'react';
import { AgentProvider } from '@/contexts/AgentContext';
import { useAuth } from '@/contexts/AuthContext';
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
  { name: 'Trip Planning', href: '/dashboard/chat', icon: MessageCircle },
  { name: 'My Customers', href: '/dashboard/customers', icon: Users },
  { name: 'My Vendors', href: '/dashboard/vendors', icon: Building },
  { name: 'Trip Library', href: '/dashboard/itineraries', icon: Map },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Profile', href: '/dashboard/profile', icon: User },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

function DashboardSidebar() {
  const { agent, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    logout();
    router.push('/');
  };

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col h-full">
      {/* Logo and Agency Info */}
      <div className="p-6 border-b">
        <div className="flex items-center space-x-2 mb-4">
          <Plane className="h-8 w-8 text-primary-600" />
          <span className="text-xl font-bold text-gray-900">WanderBuddy</span>
        </div>
        {agent && (
          <div className="text-sm">
            <p className="font-medium text-gray-900 truncate">{agent.companyName || 'Your Agency'}</p>
            <p className="text-gray-600 truncate">{agent.agentName}</p>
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
            src={agent?.profileImageUrl || "https://ui-avatars.com/api/?name=" + encodeURIComponent(agent?.agentName || "Agent")}
            alt={agent?.agentName || "Agent"}
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {agent?.agentName || "Agent"}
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
  const { isAuthenticated, isLoading, agent, token } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  // Ensure component is mounted on client side
  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!mounted) return; // Don't run on server side
    
    console.log('🏠 DASHBOARD AUTH CHECK:', {
      mounted,
      isLoading,
      isAuthenticated,
      hasAgent: !!agent,
      hasToken: !!token,
      agentEmail: agent?.email,
      tokenLength: token?.length,
      pathname: window.location.pathname
    });

    // Check localStorage directly for debugging
    const directToken = localStorage.getItem('auth_token');
    const directAgent = localStorage.getItem('agent_profile');
    const directExpires = localStorage.getItem('token_expires');
    
    console.log('🏠 DASHBOARD localStorage Check:', {
      auth_token: !!directToken,
      agent_profile: !!directAgent,
      token_expires: directExpires,
      actualToken: directToken?.substring(0, 20) + '...'
    });
    
    // Only redirect if we're sure the auth state is loaded and user is not authenticated
    if (!isLoading && !isAuthenticated) {
      console.log('🚨 DASHBOARD: REDIRECTING TO HOME - Auth check failed');
      console.log('🚨 DASHBOARD: Redirect reason:', {
        isLoading,
        isAuthenticated,
        hasAgent: !!agent,
        hasToken: !!token
      });
      router.push('/');
    } else if (!isLoading && isAuthenticated) {
      console.log('✅ DASHBOARD: Auth check passed, staying on dashboard');
    } else if (isLoading) {
      console.log('⏳ DASHBOARD: Still loading auth state...');
    }
  }, [isAuthenticated, isLoading, router, agent, token, mounted]);

  // Don't render anything on server side
  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-600">Checking authentication...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <DashboardSidebar />
      <main className="flex-1 overflow-hidden">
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
