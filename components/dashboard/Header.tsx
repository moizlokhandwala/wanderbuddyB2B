'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronDown, Bell, User, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Breadcrumbs from './Breadcrumbs';

const getTitle = (pathname: string) => {
  if (pathname.startsWith('/dashboard/trips/')) {
    const tripId = pathname.split('/').pop();
    // In a real app, you'd fetch trip details by ID
    return `Trip Details #${tripId}`;
  }
  if (pathname === '/dashboard/trips') return 'My Trips';
  if (pathname === '/dashboard/profile') return 'My Profile';
  if (pathname === '/dashboard/settings') return 'Settings';
  return 'Dashboard';
};

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { agent, logout } = useAuth();
  const title = getTitle(pathname);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const lastSaved = '2 minutes ago';

  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-3">
          <Breadcrumbs />
        </div>
        <div className="flex justify-between items-center h-12">
          <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
          
          <div className="flex items-center space-x-4">
            <button 
              className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              onClick={() => {}}
            >
              <span className="sr-only">View notifications</span>
              <div className="relative">
                <Bell className="h-6 w-6" />
                <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
              </div>
            </button>

            <div className="relative ml-3" ref={menuRef}>
              <div>
                <button
                  type="button"
                  className="max-w-xs bg-white flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  id="user-menu"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  <span className="sr-only">Open user menu</span>
                  <img
                    className="h-8 w-8 rounded-full"
                    src={agent?.profileImageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(agent?.agentName || 'User')}`}
                    alt={agent?.agentName || 'User'}
                  />
                  <span className="hidden md:inline-flex ml-2 text-sm font-medium text-gray-700">
                    {agent?.agentName || 'User'}
                    <ChevronDown className="ml-1 h-4 w-4 text-gray-400" />
                  </span>
                </button>
              </div>

              {isMenuOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 focus:outline-none z-10">
                  <div className="px-4 py-3">
                    <p className="text-sm font-medium text-gray-900 truncate">{agent?.agentName}</p>
                    <p className="text-sm text-gray-500 truncate">{agent?.email}</p>
                  </div>
                  <div className="py-1">
                    <Link
                      href="/dashboard/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <User className="mr-3 h-5 w-5 text-gray-400" />
                      Profile
                    </Link>
                    <Link
                      href="/dashboard/settings"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Settings className="mr-3 h-5 w-5 text-gray-400" />
                      Settings
                    </Link>
                  </div>
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut className="mr-3 h-5 w-5 text-gray-400" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
