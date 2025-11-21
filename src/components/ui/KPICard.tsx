import React from 'react';
import { BoxIcon } from 'lucide-react';
interface KPICardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: BoxIcon;
  color: 'cyan' | 'amber' | 'purple' | 'emerald';
}
export function KPICard({
  label,
  value,
  change,
  trend,
  icon: Icon,
  color
}: KPICardProps) {
  const colorClasses = {
    cyan: {
      bg: 'bg-cyan-50',
      icon: 'text-cyan-600',
      trend: 'text-cyan-600'
    },
    amber: {
      bg: 'bg-amber-50',
      icon: 'text-amber-600',
      trend: 'text-amber-600'
    },
    purple: {
      bg: 'bg-purple-50',
      icon: 'text-purple-600',
      trend: 'text-purple-600'
    },
    emerald: {
      bg: 'bg-emerald-50',
      icon: 'text-emerald-600',
      trend: 'text-emerald-600'
    }
  };
  const trendColors = {
    up: 'text-emerald-600',
    down: 'text-red-600',
    neutral: 'text-gray-600'
  };
  return <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-2">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
          {change && trend && <p className={`text-sm font-medium ${trendColors[trend]}`}>
              {change}
            </p>}
        </div>
        <div className={`${colorClasses[color].bg} p-3 rounded-xl`}>
          <Icon className={`w-6 h-6 ${colorClasses[color].icon}`} />
        </div>
      </div>
    </div>;
}