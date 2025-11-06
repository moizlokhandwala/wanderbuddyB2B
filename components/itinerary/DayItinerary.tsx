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
      <div className={`w-full flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border transition-all group ${
        dayItinerary.isCollapsed 
          ? 'border-gray-200 bg-gray-50' 
          : 'border-primary-200 hover:shadow-md'
      }`}>
        <button
          onClick={() => onToggleCollapse(dayIndex)}
          className="flex items-center space-x-3 flex-1 text-left"
        >
          <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
            dayItinerary.isCollapsed 
              ? 'bg-gray-200 text-gray-600' 
              : 'bg-primary-100 text-primary-600'
          }`}>
            <span className="font-bold text-xs whitespace-nowrap">Day {dayItinerary.day}</span>
          </div>
          <div>
            <h3 className={`font-semibold transition-colors ${
              dayItinerary.isCollapsed ? 'text-gray-600' : 'text-adventure-800'
            }`}>
              {dayItinerary.date}
            </h3>
            <p className={`text-sm transition-colors ${
              dayItinerary.isCollapsed ? 'text-gray-500' : 'text-adventure-600'
            }`}>
              {dayItinerary.items.length} activities • ${dayItinerary.totalCost}
              {dayItinerary.isCollapsed && (
                <span className="ml-2 px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded-full">
                  Collapsed
                </span>
              )}
            </p>
          </div>
        </button>
        <div className="flex items-center space-x-2">
          {/* Map Icon */}
          <button
            onClick={() => onMapClick(dayItinerary)}
            className={`p-2 rounded-lg transition-colors group/map ${
              dayItinerary.isCollapsed 
                ? 'hover:bg-gray-200 text-gray-500' 
                : 'hover:bg-primary-100 text-primary-600'
            }`}
            title={`View map for Day ${dayItinerary.day}`}
          >
            <MapPin className={`h-4 w-4 transition-colors ${
              dayItinerary.isCollapsed 
                ? 'group-hover/map:text-gray-600' 
                : 'group-hover/map:text-primary-700'
            }`} />
          </button>
          <button
            onClick={() => onToggleCollapse(dayIndex)}
            className={`p-1 rounded transition-colors ${
              dayItinerary.isCollapsed ? 'text-gray-400' : 'text-adventure-400'
            }`}
          >
            {dayItinerary.isCollapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronDown className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Day Items */}
      {!dayItinerary.isCollapsed && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="space-y-4 overflow-hidden"
        >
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
        </motion.div>
      )}
    </motion.div>
  )
}
