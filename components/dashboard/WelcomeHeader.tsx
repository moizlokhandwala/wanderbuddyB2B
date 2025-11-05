'use client';

interface WelcomeHeaderProps {
  userName: string;
}

export default function WelcomeHeader({ userName }: WelcomeHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold text-gray-800">Welcome back, {userName}!</h1>
      <p className="text-gray-500 mt-1">Here's your travel snapshot.</p>
    </div>
  );
}
