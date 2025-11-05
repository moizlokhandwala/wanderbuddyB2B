'use client';

import { Calendar } from 'lucide-react';

interface UpcomingTrip {
  id: number;
  destination: string;
  dates: string;
  countdown: number;
  imageUrl: string;
}

interface UpcomingTripsProps {
  trips: UpcomingTrip[];
}

export default function UpcomingTrips({ trips }: UpcomingTripsProps) {
  if (trips.length === 0) {
    return null; // Don't render the component if there are no upcoming trips
  }

  const nextTrip = trips[0]; // Displaying only the next upcoming trip

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <h2 className="text-xl font-semibold text-gray-700 p-4 border-b">Upcoming Trip</h2>
      <div className="relative">
        <img src={nextTrip.imageUrl} alt={nextTrip.destination} className="h-56 w-full object-cover" />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h3 className="text-2xl font-bold text-white">{nextTrip.destination}</h3>
          <p className="text-gray-200 flex items-center"><Calendar className="h-4 w-4 mr-2" /> {nextTrip.dates}</p>
        </div>
      </div>
      <div className="p-4 bg-primary-50 text-center">
        <p className="text-lg font-semibold text-primary-700">Leaving in {nextTrip.countdown} days!</p>
      </div>
    </div>
  );
}
