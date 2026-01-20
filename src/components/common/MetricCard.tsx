import React from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  change?: number;
  changeType?: 'increase' | 'decrease';
  icon?: React.ReactNode;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  changeType = 'increase',
  icon,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        {icon && <div className="text-primary-600">{icon}</div>}
      </div>
      <div className="flex items-baseline space-x-2">
        <span className="text-3xl font-bold text-gray-900">{value}</span>
        {change !== undefined && (
          <span
            className={`text-sm font-medium ${
              changeType === 'increase' ? 'text-accent-green-600' : 'text-accent-orange-600'
            }`}
          >
            {changeType === 'increase' ? '↑' : '↓'} {Math.abs(change)}%
          </span>
        )}
      </div>
      {change !== undefined && (
        <p className="text-xs text-gray-500 mt-2">
          {changeType === 'increase' ? '高于' : '低于'}行业平均水平
        </p>
      )}
    </div>
  );
};

export default MetricCard;
