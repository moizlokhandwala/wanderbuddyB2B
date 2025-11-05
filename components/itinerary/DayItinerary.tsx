'use client'

import { motion } from 'framer-motion'
import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down';
import ChevronRight from 'lucide-react/dist/esm/icons/chevron-right';
import MapPin from 'lucide-react/dist/esm/icons/map-pin';
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import ItineraryItem from './ItineraryItem'
import { DayItinerary as DayItineraryType, ItineraryItem as ItineraryItemType } from '../../types'

interface DayItineraryProps {
  dayItinerary: DayItineraryType
  dayIndex: number
  sensors: any
  onToggleCollapse: (dayIndex: number) => void
  onDragEnd: (event: any) => void
  onMapClick: (dayItinerary: DayItineraryType) => void
}

export default function DayItinerary({
  dayItinerary,
  dayIndex,
  sensors,
  onToggleCollapse,
  onDragEnd,
  onMapClick
}: DayItineraryProps) {
  return (
    <motion.div
      key={dayItinerary.day}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: dayIndex * 0.1 }}
      className="space-y-4"
    >
      {/* Day Header */}
      <div className="w-full flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-primary-200 hover:shadow-md transition-all group">
        <button
          onClick={() => onToggleCollapse(dayIndex)}
          className="flex items-center space-x-3 flex-1 text-left"
        >
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-600 font-bold text-xs whitespace-nowrap">Day {dayItinerary.day}</span>
          </div>
          <div>
            <h3 className="font-semibold text-adventure-800">{dayItinerary.date}</h3>
            <p className="text-sm text-adventure-600">{dayItinerary.items.length} activities • ${dayItinerary.totalCost}</p>
          </div>
        </button>
        <div className="flex items-center space-x-2">
          {/* Map Icon */}
          <button
            onClick={() => onMapClick(dayItinerary)}
            className="p-2 hover:bg-primary-100 rounded-lg transition-colors group/map"
            title={`View map for Day ${dayItinerary.day}`}
          >
            <MapPin className="h-4 w-4 text-primary-600 group-hover/map:text-primary-700" />
          </button>
          <button
            onClick={() => onToggleCollapse(dayIndex)}
            className="p-1"
          >
            {dayItinerary.isCollapsed ? (
              <ChevronRight className="h-5 w-5 text-adventure-400" />
            ) : (
              <ChevronDown className="h-5 w-5 text-adventure-400" />
            )}
          </button>
        </div>
      </div>

      {/* Day Items */}
      {!dayItinerary.isCollapsed && (
        <div className="space-y-4">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={onDragEnd}
          >
            <SortableContext
              items={dayItinerary.items.map(item => item.id)}
              strategy={verticalListSortingStrategy}
              id={`day-${dayIndex}`}
            >
              {dayItinerary.items.map((item, itemIndex) => (
                <ItineraryItem key={item.id} item={item} itemIndex={itemIndex} />
              ))}
            </SortableContext>
          </DndContext>
        </div>
      )}
    </motion.div>
  )
}
