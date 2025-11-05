'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Trip, TripStatus } from '@/types';
import {
  Calendar,
  MoreHorizontal,
  Pencil,
  Copy,
  Archive,
  Trash,
} from 'lucide-react';
import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';

interface TripCardProps {
  trip: Trip;
  href: string;
}

const statusColors: { [key in TripStatus]: string } = {
  Draft: 'bg-yellow-100 text-yellow-800',
  Finalized: 'bg-blue-100 text-blue-800',
  Booked: 'bg-green-100 text-green-800',
  Archived: 'bg-gray-100 text-gray-800',
};

export default function TripCard({ trip, href }: TripCardProps) {
  const handleAction = (action: string) => {
    // In a real app, you'd handle these actions (e.g., API calls, state updates)
    console.log(`${action} trip ${trip.id}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full group">
      <Link href={href} passHref legacyBehavior>
        <a className="flex flex-col flex-grow">
          <div className="relative">
            <Image
              src={trip.imageUrl}
              alt={trip.destination}
              width={400}
              height={200}
              className="w-full h-40 object-cover"
            />
          </div>
          <div className="p-4 flex-grow flex flex-col">
            <div className="flex-grow">
              <h3 className="text-lg font-bold text-gray-800 truncate group-hover:text-primary-600 transition-colors">{trip.title}</h3>
              <p className="text-sm text-gray-500 truncate">{trip.destination}</p>
            </div>
            <div className="flex items-center text-sm text-gray-600 mt-2 mb-4">
              <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
              <span>{trip.dates}</span>
            </div>
            <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[trip.status]}`}>
                {trip.status}
              </span>
              <div className="text-sm font-medium text-primary-600 group-hover:underline">
                Open
              </div>
            </div>
          </div>
        </a>
      </Link>
      <div className="p-4 pt-0 text-right">
        <TripActionsMenu onAction={handleAction} />
      </div>
    </div>
  );
}

function TripActionsMenu({ onAction }: { onAction: (action: string) => void }) {
  const menuItems = [
    { label: 'Duplicate', icon: Copy, action: 'duplicate' },
    { label: 'Archive', icon: Archive, action: 'archive' },
    { label: 'Delete', icon: Trash, action: 'delete', isDestructive: true },
  ];

  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <Menu.Button className="p-1 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
          <MoreHorizontal className="h-5 w-5" />
        </Menu.Button>
      </div>
      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="absolute right-0 w-48 mt-2 origin-top-right bg-white divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
          <div className="px-1 py-1 ">
            {menuItems.map((item) => (
              <Menu.Item key={item.action}>
                {({ active }: { active: boolean }) => (
                  <button
                    onClick={() => onAction(item.action)}
                    className={`${
                      active ? 'bg-gray-100' : ''
                    } group flex rounded-md items-center w-full px-2 py-2 text-sm ${
                      item.isDestructive ? 'text-red-600' : 'text-gray-900'
                    }`}
                  >
                    <item.icon className="w-5 h-5 mr-2" aria-hidden="true" />
                    {item.label}
                  </button>
                )}
              </Menu.Item>
            ))}
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
}
