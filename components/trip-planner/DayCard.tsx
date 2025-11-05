'use client';

import { useState, useEffect } from 'react';
import { DayItinerary, ItineraryItem as ItineraryItemType } from '@/types';
import { MoreVertical, GripVertical, Trash2, RefreshCw } from 'lucide-react';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableItem } from './SortableItem';

interface DayCardProps {
  day: DayItinerary;
  isDragging?: boolean;
}

// Placeholder for the individual activity item component
const ItineraryActivity = ({ item, isDragging, onRemove }: { item: ItineraryItemType, isDragging?: boolean, onRemove: (id: string) => void }) => (
  <div className={`flex items-center gap-4 p-2 rounded-md transition-shadow ${isDragging ? 'shadow-lg bg-white' : 'hover:bg-gray-50'}`}>
    <GripVertical className="h-5 w-5 text-gray-400 cursor-grab" />
    <div className="flex-grow">
      <p className="font-semibold">{item.title}</p>
      <p className="text-sm text-gray-500">{item.time} &bull; {item.location}</p>
    </div>
    <p className="font-semibold">{item.cost}</p>
    <Menu as="div" className="relative">
      <MenuButton className="btn-icon">
        <MoreVertical className="h-5 w-5" />
      </MenuButton>
      <MenuItems anchor="bottom end" className="w-40 origin-top-right bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none rounded-md z-10">
        <div className="py-1">
          <MenuItem>
            {({ active }) => (
              <button
                onClick={() => onRemove(item.id)}
                className={`${active ? 'bg-gray-100 text-gray-900' : 'text-gray-700'} group flex w-full items-center px-4 py-2 text-sm`}
              >
                <Trash2 className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
                Remove
              </button>
            )}
          </MenuItem>
          <MenuItem>
            {({ active }) => (
              <button
                disabled
                className={`${active ? 'bg-gray-100 text-gray-900' : 'text-gray-700'} group flex w-full items-center px-4 py-2 text-sm disabled:opacity-50`}
              >
                <RefreshCw className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
                Regenerate
              </button>
            )}
          </MenuItem>
        </div>
      </MenuItems>
    </Menu>
  </div>
);

export default function DayCard({ day, isDragging }: DayCardProps) {
  const [activities, setActivities] = useState<ItineraryItemType[]>(day.items);

  useEffect(() => {
    setActivities(day.items);
  }, [day.items]);

  const handleRemoveActivity = (id: string) => {
    setActivities((currentActivities) => currentActivities.filter(activity => activity.id !== id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setActivities((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm border transition-shadow ${isDragging ? 'shadow-xl ring-2 ring-primary-500' : ''}`}>
      {/* Day Header */}
      <div className="p-4 flex justify-between items-center border-b bg-gray-50 rounded-t-lg">
        <div>
          <h3 className="text-lg font-bold">Day {day.day} <span className="font-normal text-gray-500">- {day.date}</span></h3>
          <p className="text-sm text-gray-600">Total: €{day.totalCost}</p>
        </div>
        <button className="btn-icon"><MoreVertical className="h-5 w-5" /></button>
      </div>

      {/* Activities List */}
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={activities} strategy={verticalListSortingStrategy}>
          <div className="p-2 space-y-2">
            {activities.map(item => (
              <SortableItem key={item.id} id={item.id}>
                {(isDragging) => <ItineraryActivity item={item} isDragging={isDragging} onRemove={handleRemoveActivity} />}
              </SortableItem>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
