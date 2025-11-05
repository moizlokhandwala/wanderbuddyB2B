import { DashboardData, DayItinerary, Message } from '@/types';

const sampleItinerary: DayItinerary[] = [
  {
    id: 'sample-day-1',
    day: 1,
    date: '2024-08-15',
    items: [
      { id: 'item-1', day: 1, title: 'Arrival & Check-in', description: 'Arrive at CDG, transfer to hotel', time: '14:00', location: 'Hotel Le Meurice', cost: '€350', type: 'hotel' },
      { id: 'item-2', day: 1, title: 'Eiffel Tower', description: 'Visit the iconic landmark', time: '17:00', location: 'Eiffel Tower', cost: '€25', type: 'activity' },
    ],
    totalCost: 375,
    isCollapsed: false,
  },
  {
    id: 'day-2',
    day: 2,
    date: '2024-08-16',
    items: [
      { id: 'item-3', day: 2, title: 'Louvre Museum', description: 'Explore world-famous art', time: '10:00', location: 'Louvre Museum', cost: '€17', type: 'activity' },
    ],
    totalCost: 17,
    isCollapsed: false,
  },
];

const sampleMessages: Message[] = [
  { id: 'msg-1', text: 'Can we find a good croissant place near the hotel?', sender: 'user', timestamp: new Date('2024-08-14T10:00:00Z') },
  { id: 'msg-2', text: 'Of course! I recommend Du Pain et des Idées, a short walk from your hotel. I have added it to your itinerary for Day 2 morning.', sender: 'ai', timestamp: new Date('2024-08-14T10:05:00Z') },
];

const mockData: { [key: number]: DashboardData } = {
  // User 1: Existing user with data
  1: {
    user: {
      id: 1,
      name: 'Alex',
      email: 'alex@example.com',
      password: 'password123',
      avatarUrl: 'https://i.pravatar.cc/150?u=alex',
    },
    trips: [
      {
        id: 1,
        title: 'Summer in Paris',
        destination: 'Paris, France',
        dates: 'Aug 15 - Aug 22, 2024',
        status: 'Booked',
        imageUrl: 'https://picsum.photos/seed/paris/400/300',
        bookedBy: { type: 'ai' },
        itinerary: [
          {
            id: 'day-1',
            day: 1,
            date: '2024-08-15',
            items: [
              { id: 'item-1', day: 1, title: 'Arrival & Check-in', description: 'Arrive at CDG, transfer to hotel', time: '14:00', location: 'Hotel Le Meurice', cost: '€350', type: 'hotel' },
              { id: 'item-2', day: 1, title: 'Eiffel Tower', description: 'Visit the iconic landmark', time: '17:00', location: 'Eiffel Tower', cost: '€25', type: 'activity' },
            ],
            totalCost: 375,
            isCollapsed: false,
          },
          {
            id: 'day-2',
            day: 2,
            date: '2024-08-16',
            items: [
              { id: 'item-3', day: 2, title: 'Louvre Museum', description: 'Explore world-famous art', time: '10:00', location: 'Louvre Museum', cost: '€17', type: 'activity' },
            ],
            totalCost: 17,
            isCollapsed: false,
          },
        ],
        messages: sampleMessages,
      },
      {
        id: 2,
        title: 'Tokyo Adventure',
        destination: 'Tokyo, Japan',
        dates: 'Oct 10 - Oct 20, 2024',
        status: 'Finalized',
        imageUrl: 'https://picsum.photos/seed/tokyo/400/300',
        bookedBy: { type: 'human', name: 'John Doe', company: 'TravelCo' },
      },
      {
        id: 3,
        title: 'New York Getaway',
        destination: 'New York, USA',
        dates: 'Sep 01 - Sep 05, 2024',
        status: 'Draft',
        imageUrl: 'https://picsum.photos/seed/newyork/400/300',
      },
      {
        id: 4,
        title: 'Italian Holiday',
        destination: 'Rome, Italy',
        dates: 'May 05 - May 12, 2024',
        status: 'Archived',
        imageUrl: 'https://picsum.photos/seed/rome/400/300',
      },
    ],
    suggestedTrips: {
      'October 2024': [
        {
          id: 5,
          destination: 'Munich, Germany',
          reason: 'Oktoberfest',
          imageUrl: 'https://picsum.photos/seed/munich/400/300',
        },
        {
          id: 6,
          destination: 'Salem, Massachusetts',
          reason: 'Halloween Festivities',
          imageUrl: 'https://picsum.photos/seed/salem/400/300',
        },
      ],
      'November 2024': [
        {
          id: 7,
          destination: 'Chiang Mai, Thailand',
          reason: 'Yi Peng Lantern Festival',
          imageUrl: 'https://picsum.photos/seed/chiangmai/400/300',
        },
      ],
    },
  },
  // User 2: New user with no data
  2: {
    user: {
      id: 2,
      name: 'Sam',
      email: 'sam@example.com',
      password: 'password123',
      avatarUrl: 'https://i.pravatar.cc/150?u=sam',
    },
    trips: [
      {
        id: 5,
        title: 'Exploring Berlin',
        destination: 'Berlin, Germany',
        dates: 'Nov 11 - Nov 18, 2024',
        status: 'Draft',
        imageUrl: 'https://picsum.photos/seed/berlin/400/300',
      },
      {
        id: 6,
        title: 'Canal Tours',
        destination: 'Amsterdam, Netherlands',
        dates: 'Jun 20 - Jun 25, 2024',
        status: 'Archived',
        imageUrl: 'https://picsum.photos/seed/amsterdam/400/300',
      },
    ],
    suggestedTrips: {
      'October 2024': [
        {
          id: 5,
          destination: 'Munich, Germany',
          reason: 'Oktoberfest',
          imageUrl: 'https://picsum.photos/seed/munich/400/300',
        },
      ],
      'November 2024': [
        {
          id: 7,
          destination: 'Chiang Mai, Thailand',
          reason: 'Yi Peng Lantern Festival',
          imageUrl: 'https://picsum.photos/seed/chiangmai/400/300',
        },
      ],
    },
  },
};

export default mockData;
