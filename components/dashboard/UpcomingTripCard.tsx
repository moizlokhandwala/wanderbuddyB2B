'use client';

import Image from 'next/image';
import Link from 'next/link';
import Calendar from 'lucide-react/dist/esm/icons/calendar';

interface UpcomingTripCardProps {
  trip: {
    destination: string;
    startDate: string;
    endDate: string;
    imageUrl: string;
    countdown: number;
  };
}

export default function UpcomingTripCard({ trip }: UpcomingTripCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
      <Image src={trip.imageUrl} alt={trip.destination} width={400} height={200} className="w-full h-48 object-cover" />
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-500">Upcoming Trip</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">{trip.destination}</h3>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold text-primary-600">{trip.countdown}</p>
            <p className="text-sm text-gray-500">days to go</p>
          </div>
        </div>
        <div className="flex items-center text-gray-600 mt-4">
          <Calendar className="h-5 w-5 mr-2" />
          <span>{trip.startDate} - {trip.endDate}</span>
        </div>
        <div className="mt-6">
          <Link href="/dashboard/trips/1" className="w-full text-center block bg-primary-600 text-white rounded-lg py-2 hover:bg-primary-700 transition-colors">
            View Itinerary
          </Link>
        </div>
      </div>
    </div>
  );
}
