import React from 'react';
import { TopicStatus } from '../types';
import { CheckCircle2, TrendingUp, AlertCircle, CircleDashed } from 'lucide-react';

interface StatusBadgeProps {
  status: TopicStatus;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const configs = {
    'strong': {
      label: 'Strong',
      classes: 'bg-emerald-50 text-emerald-700 border-emerald-200/80 ring-emerald-500/10',
      icon: CheckCircle2,
      dotColor: 'bg-emerald-500',
    },
    'developing': {
      label: 'Developing',
      classes: 'bg-sky-50 text-sky-700 border-sky-200/80 ring-sky-500/10',
      icon: TrendingUp,
      dotColor: 'bg-sky-500',
    },
    'needs-attention': {
      label: 'Needs attention',
      classes: 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-500/10',
      icon: AlertCircle,
      dotColor: 'bg-amber-500',
    },
    'not-started': {
      label: 'Not started',
      classes: 'bg-stone-100 text-stone-600 border-stone-200 ring-stone-400/10',
      icon: CircleDashed,
      dotColor: 'bg-stone-400',
    },
  };

  const current = configs[status];
  const IconComponent = current.icon;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-xs font-semibold gap-1.5',
    lg: 'px-3 py-1.5 text-sm font-semibold gap-2',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border ring-1 whitespace-nowrap tracking-wide select-none ${current.classes} ${sizeClasses[size]}`}
      role="status"
      aria-label={`Status: ${current.label}`}
    >
      <IconComponent className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} aria-hidden="true" />
      <span>{current.label}</span>
    </span>
  );
};
