'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import Cookies from 'js-cookie';
import { ChevronDown, Bell } from 'lucide-react';
import { useState } from 'react';
import { useUser } from '@/contexts/UserContext';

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
  const { currentUser } = useUser();
  const title = getTitle(pathname);

  const handleLogout = () => {
    Cookies.remove('auth_token');
    Cookies.remove('userId');
    router.push('/');
  };

  // Mock data
  const lastSaved = '2 minutes ago';
  const user = currentUser || {
    name: 'Guest',
    avatarUrl: 'https://picsum.photos/seed/avatar/40/40',
  };

  return (
    <header className="bg-white shadow-sm p-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
          {pathname.startsWith('/dashboard/trips/') && (
            <p className="text-sm text-gray-500">Last saved: {lastSaved}</p>
          )}
        </div>
        <div className="flex items-center space-x-4">
          <button className="relative">
            <Bell className="h-6 w-6 text-gray-500 hover:text-gray-700" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-primary-500 ring-2 ring-white"></span>
          </button>
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center space-x-2"
            >
              <img src={user.avatarUrl} alt="User Avatar" className="h-8 w-8 rounded-full" />
              <span className="hidden md:block font-medium text-gray-700">{user.name}</span>
              <ChevronDown className="h-4 w-4 text-gray-500" />
            </button>
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 ring-1 ring-black ring-opacity-5">
                <Link href="/dashboard/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</Link>
                <Link href="/dashboard/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</Link>
                <div className="border-t border-gray-100 my-1"></div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
