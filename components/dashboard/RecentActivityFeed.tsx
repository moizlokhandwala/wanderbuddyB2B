'use client';

import Link from 'next/link';
import { Plane, MapPin, Plus } from 'lucide-react';
import { Trip } from '@/types';

const activityIcons = {
  Draft: MapPin,
  Finalized: Plane,
  Booked: Plane,
  Archived: Plus,
};

interface RecentActivityFeedProps {
  trips: Trip[];
}

export default function RecentActivityFeed({ trips }: RecentActivityFeedProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
      <ul className="space-y-4">
        {trips.map((trip) => {
          const Icon = activityIcons[trip.status] || MapPin;
          return (
            <li key={trip.id} className="flex items-start">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary-600" />
                </div>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm text-gray-700">
                  <Link href={`/dashboard/trips`} className="font-medium text-gray-900 hover:underline">
                    {trip.title}
                  </Link>
                  <span className="text-gray-500"> - {trip.destination}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">Status: {trip.status} &bull; {trip.dates}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
