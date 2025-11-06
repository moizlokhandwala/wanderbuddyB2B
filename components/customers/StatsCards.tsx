import { motion } from 'framer-motion';
import { Users, TrendingUp, DollarSign, Star } from 'lucide-react';

interface StatsCardsProps {
  stats: {
    totalCustomers: number;
    averageTrips: number;
    totalRevenue: number;
    averageSpending: number;
  };
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: 'Total Customers',
      value: stats.totalCustomers,
      icon: Users,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600',
      delay: 0.1
    },
    {
      title: 'Avg Trips',
      value: stats.averageTrips.toFixed(1),
      icon: TrendingUp,
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600',
      delay: 0.2
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      bgColor: 'bg-primary-100',
      iconColor: 'text-primary-600',
      delay: 0.3
    },
    {
      title: 'Avg Spending',
      value: `$${stats.averageSpending.toLocaleString()}`,
      icon: Star,
      bgColor: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
      delay: 0.4
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: card.delay }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{card.title}</p>
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            </div>
            <div className={`h-12 w-12 ${card.bgColor} rounded-lg flex items-center justify-center`}>
              <card.icon className={`h-6 w-6 ${card.iconColor}`} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}