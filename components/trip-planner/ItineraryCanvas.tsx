'use client';

import { List, Map } from 'lucide-react';
import { Trip, DayItinerary } from '@/types';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableItem } from './SortableItem';
import DayCard from './DayCard';

interface ItineraryCanvasProps {
  trip: Trip;
  itinerary: DayItinerary[];
  onItineraryChange: (newItinerary: DayItinerary[]) => void;
  viewMode: 'list' | 'map';
  onViewModeChange: (newViewMode: 'list' | 'map') => void;
}

export default function ItineraryCanvas({ trip, itinerary, onItineraryChange, viewMode, onViewModeChange }: ItineraryCanvasProps) {
  const totalCost = itinerary.reduce((acc, day) => acc + day.totalCost, 0);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = itinerary.findIndex((item) => item.id === active.id);
      const newIndex = itinerary.findIndex((item) => item.id === over.id);
      onItineraryChange(arrayMove(itinerary, oldIndex, newIndex));
    }
  };

  return (
    <div className="bg-gray-50 h-full overflow-y-auto rounded-lg">
      <div className="p-4 sticky top-0 bg-gray-50 z-10 border-b flex justify-between items-center">
        <div>
            <h2 className="text-xl font-bold text-gray-800">Itinerary</h2>
            <p className="text-sm text-gray-500">Total Cost: €{totalCost}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onViewModeChange('list')}
            className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'hover:bg-gray-200'}`}
            aria-label="List view"
          >
            <List className="h-5 w-5" />
          </button>
          <button
            onClick={() => onViewModeChange('map')}
            className={`p-2 rounded-md ${viewMode === 'map' ? 'bg-primary-100 text-primary-600' : 'hover:bg-gray-200'}`}
            aria-label="Map view"
          >
            <Map className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="p-4">
        {viewMode === 'list' ? (
          <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={itinerary} strategy={verticalListSortingStrategy}>
              <div className="space-y-6">
                {itinerary.length ? (
                  itinerary.map((day: DayItinerary) => (
                    <SortableItem key={day.id} id={day.id}>
                      {(isDragging) => <DayCard day={day} isDragging={isDragging} />}
                    </SortableItem>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-8">No itinerary created for this trip yet.</p>
                )}
              </div>
            </SortableContext>
          </DndContext>
        ) : (
          <div className="text-center text-gray-500 py-8">
            <p>Map view will be implemented here later.</p>
          </div>
        )}
      </div>
    </div>
  );
}
