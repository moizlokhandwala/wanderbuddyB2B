'use client';

import { MapPin } from 'lucide-react';

interface SuggestedTrip {
  id: number;
  destination: string;
  reason: string;
  imageUrl: string;
}

interface SuggestedTripsData {
  [month: string]: SuggestedTrip[];
}

interface SuggestedTripsProps {
  suggestions: SuggestedTripsData;
}

export default function SuggestedTrips({ suggestions }: SuggestedTripsProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Suggested Trips</h2>
      <div className="space-y-6">
        {Object.entries(suggestions).map(([month, trips]) => (
          <div key={month}>
            <h3 className="text-lg font-semibold text-gray-600 mb-3">{month}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {trips.map((trip) => (
                <div key={trip.id} className="flex items-center space-x-4 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <img src={trip.imageUrl} alt={trip.destination} className="h-16 w-16 rounded-md object-cover" />
                  <div>
                    <p className="font-bold text-gray-800">{trip.destination}</p>
                    <p className="text-sm text-gray-500 flex items-center"><MapPin className="h-3 w-3 mr-1" /> {trip.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
