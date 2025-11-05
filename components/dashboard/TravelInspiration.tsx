'use client';

import Image from 'next/image';
import Link from 'next/link';

interface InspirationCardProps {
  destination: {
    name: string;
    description: string;
    imageUrl: string;
  };
}

function InspirationCard({ destination }: InspirationCardProps) {
  return (
    <Link href={`/chat?destination=${destination.name}`} className="block group">
      <div className="relative rounded-lg overflow-hidden shadow-md transform group-hover:shadow-xl transition-shadow duration-300">
        <Image src={destination.imageUrl} alt={destination.name} width={300} height={400} className="w-full h-64 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
          <h4 className="text-xl font-bold text-white">{destination.name}</h4>
          <p className="text-sm text-gray-200 mt-1">{destination.description}</p>
        </div>
      </div>
    </Link>
  );
}

interface TravelInspirationProps {
  destinations: {
    name: string;
    description: string;
    imageUrl: string;
  }[];
}

export default function TravelInspiration({ destinations }: TravelInspirationProps) {
  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Travel Inspiration</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {destinations.map((dest) => (
          <InspirationCard key={dest.name} destination={dest} />
        ))}
      </div>
    </div>
  );
}
