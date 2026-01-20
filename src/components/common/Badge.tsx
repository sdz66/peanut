import React from 'react';

export type BadgeType = 'skill' | 'identity' | 'status' | 'success' | 'warning';

interface BadgeProps {
  type?: BadgeType;
  text: string;
  size?: 'sm' | 'md' | 'lg';
}

const Badge: React.FC<BadgeProps> = ({ type = 'skill', text, size = 'md' }) => {
  const getStyles = () => {
    const baseStyles = 'inline-flex items-center font-medium rounded-full';

    const sizeStyles = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-0.5 text-sm',
      lg: 'px-3 py-1 text-base',
    };

    const typeStyles = {
      skill: 'bg-primary-100 text-primary-800',
      identity: 'bg-accent-cyan-100 text-accent-cyan-800',
      status: 'bg-gray-100 text-gray-800',
      success: 'bg-accent-green-100 text-accent-green-800',
      warning: 'bg-accent-orange-100 text-accent-orange-800',
    };

    return `${baseStyles} ${sizeStyles[size]} ${typeStyles[type]}`;
  };

  return <span className={getStyles()}>{text}</span>;
};

export default Badge;
