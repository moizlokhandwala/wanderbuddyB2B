'use client'

import { motion } from 'framer-motion'
import Clock from 'lucide-react/dist/esm/icons/clock';
import MapPin from 'lucide-react/dist/esm/icons/map-pin';
import DollarSign from 'lucide-react/dist/esm/icons/dollar-sign';
import Users from 'lucide-react/dist/esm/icons/users';
import Plane from 'lucide-react/dist/esm/icons/plane';
import GripVertical from 'lucide-react/dist/esm/icons/grip-vertical';
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ItineraryItem as ItineraryItemType } from '../../types'

interface ItineraryItemProps {
  item: ItineraryItemType
  itemIndex: number
}

export default function ItineraryItem({ item, itemIndex }: ItineraryItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'flight': return <Plane className="h-4 w-4" />
      case 'hotel': return <MapPin className="h-4 w-4" />
      case 'activity': return <Users className="h-4 w-4" />
      case 'restaurant': return <DollarSign className="h-4 w-4" />
      default: return <MapPin className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'flight': return 'bg-blue-100 text-blue-600'
      case 'hotel': return 'bg-green-100 text-green-600'
      case 'activity': return 'bg-purple-100 text-purple-600'
      case 'restaurant': return 'bg-orange-100 text-orange-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: itemIndex * 0.05 }}
      className={`bg-primary-50 rounded-lg p-4 border border-primary-100 transition-all ${
        isDragging 
          ? 'shadow-lg rotate-2 scale-105 bg-white border-primary-300 z-50' 
          : 'hover:shadow-md'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div 
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing p-1 hover:bg-primary-100 rounded transition-colors"
          >
            <GripVertical className="h-4 w-4 text-primary-400" />
          </div>
          <div className={`p-2 rounded-lg ${getTypeColor(item.type)}`}>
            {getTypeIcon(item.type)}
          </div>
          <div>
            <h4 className="font-semibold text-adventure-800">{item.title}</h4>
          </div>
        </div>
        <span className="text-sm font-medium text-primary-600">{item.cost}</span>
      </div>
      
      <p className="text-adventure-700 mb-3 ml-11">{item.description}</p>
      
      <div className="flex items-center justify-between text-sm text-adventure-600 ml-11">
        <div className="flex items-center space-x-1">
          <Clock className="h-3 w-3" />
          <span>{item.time}</span>
        </div>
        <div className="flex items-center space-x-1">
          <MapPin className="h-3 w-3" />
          <span>{item.location}</span>
        </div>
      </div>
    </motion.div>
  )
}
