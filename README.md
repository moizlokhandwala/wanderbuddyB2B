# WanderBuddy - AI-Powered Travel Agent Platform

A modern Next.js web application that serves as an AI-powered travel companion, helping users plan personalized travel experiences through intelligent itinerary generation.

## Features

- **Modern Home Page**: Clean, responsive design with light blue theme
- **AI Chat Interface**: Interactive chat with AI travel assistant
- **Real-time Itinerary Generation**: Dynamic travel plans based on user preferences
- **Authentication System**: Login, registration, and password recovery
- **Responsive Design**: Optimized for all screen sizes
- **No-scroll Layout**: Everything fits within viewport for better UX

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── AuthModal.tsx        # Authentication modal
│   └── ChatInterface.tsx    # Chat and itinerary interface
├── public/                  # Static assets
└── Configuration files
```

## Key Components

### Home Page (`app/page.tsx`)
- Hero section with compelling tagline
- "Try Now" button to access chat interface
- Authentication options (Login, Register, Forgot Password)
- Feature highlights and testimonials

### Chat Interface (`components/ChatInterface.tsx`)
- Split-screen layout: chat on left, itinerary on right
- Real-time AI conversation simulation
- Dynamic itinerary generation and display
- Responsive design with smooth animations

### Authentication Modal (`components/AuthModal.tsx`)
- Multi-mode modal (Login/Register/Forgot Password)
- Form validation and user-friendly interface
- Smooth transitions and animations

## Design Philosophy

- **Light Blue Theme**: Peaceful yet adventurous color palette
- **Modern UI/UX**: Clean, intuitive interface following best practices
- **Accessibility**: Proper contrast ratios and keyboard navigation
- **Performance**: Optimized animations and efficient rendering

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

The application uses a custom color palette defined in `tailwind.config.js`:
- Primary colors (blues): For main UI elements
- Adventure colors (grays): For text and secondary elements

## Future Enhancements

- Backend integration for real AI responses
- User authentication with database
- Trip saving and sharing functionality
- Payment integration for bookings
- Mobile app development
