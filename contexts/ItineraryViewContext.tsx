'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface ItineraryViewContextType {
  showItinerary: boolean;
  setShowItinerary: (show: boolean) => void;
  toggleItinerary: () => void;
}

const ItineraryViewContext = createContext<ItineraryViewContextType | undefined>(undefined);

export function ItineraryViewProvider({ children }: { children: ReactNode }) {
  const [showItinerary, setShowItinerary] = useState(false);

  const toggleItinerary = () => {
    setShowItinerary(!showItinerary);
  };

  return (
    <ItineraryViewContext.Provider value={{
      showItinerary,
      setShowItinerary,
      toggleItinerary
    }}>
      {children}
    </ItineraryViewContext.Provider>
  );
}

export function useItineraryView() {
  const context = useContext(ItineraryViewContext);
  if (context === undefined) {
    throw new Error('useItineraryView must be used within an ItineraryViewProvider');
  }
  return context;
}