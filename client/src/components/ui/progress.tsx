import React from 'react';

interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  variant?: 'default' | 'success' | 'warning' | 'destructive';
}

export function Progress({ value, max = 100, className = '', variant = 'default' }: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const variantStyles: Record<string, string> = {
    default: 'bg-primary',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    destructive: 'bg-destructive',
  };

  const colorClass = variantStyles[variant] || variantStyles.default;

  return (
    <div className={`w-full bg-secondary rounded-full h-2 overflow-hidden ${className}`}>
      <div
        className={`h-full transition-all duration-500 ease-out ${colorClass}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}