import { Card } from '../ui/card';
import { LucideIcon } from 'lucide-react';

interface SensorCardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: LucideIcon;
  status: 'safe' | 'warning' | 'danger';
  trend?: 'up' | 'down' | 'stable';
}

export default function SensorCard({ title, value, unit, icon: Icon, status, trend }: SensorCardProps) {
  const statusColors = {
    safe: 'border-green-500 bg-green-500/10',
    warning: 'border-orange-500 bg-orange-500/10',
    danger: 'border-red-500 bg-red-500/10'
  };

  const statusTextColors = {
    safe: 'text-green-500',
    warning: 'text-orange-500',
    danger: 'text-red-500'
  };

  const trendSymbol = {
    up: '↑',
    down: '↓',
    stable: '→'
  };

  return (
    <Card className={`bg-gray-800/50 border-2 ${statusColors[status]} p-6 transition-all hover:scale-105`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-gray-400 mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl ${statusTextColors[status]}`}>
              {value}
            </span>
            <span className="text-gray-500">{unit}</span>
          </div>
        </div>
        <Icon className={`w-8 h-8 ${statusTextColors[status]}`} />
      </div>
      
      <div className="flex items-center justify-between">
        <span className={`px-3 py-1 rounded-full text-xs ${statusColors[status]} ${statusTextColors[status]}`}>
          {status.toUpperCase()}
        </span>
        {trend && (
          <span className="text-gray-500 text-sm">
            {trendSymbol[trend]} {trend}
          </span>
        )}
      </div>
    </Card>
  );
}
