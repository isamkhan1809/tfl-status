'use client';

interface StatusBadgeProps {
  severity: number;
  description: string;
}

export default function StatusBadge({ severity, description }: StatusBadgeProps) {
  let colorClass = '';
  let dotColor = '';
  let bgClass = '';

  if (severity === 10) {
    colorClass = 'text-green-400';
    dotColor = 'bg-green-400';
    bgClass = 'bg-green-400/10 border-green-400/20';
  } else if (severity >= 5) {
    colorClass = 'text-amber-400';
    dotColor = 'bg-amber-400';
    bgClass = 'bg-amber-400/10 border-amber-400/20';
  } else if (severity >= 1) {
    colorClass = 'text-red-400';
    dotColor = 'bg-red-400';
    bgClass = 'bg-red-400/10 border-red-400/20';
  } else {
    colorClass = 'text-gray-400';
    dotColor = 'bg-gray-400';
    bgClass = 'bg-gray-400/10 border-gray-400/20';
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${bgClass} ${colorClass}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor} ${severity === 10 ? 'animate-pulse' : ''}`} />
      {description}
    </span>
  );
}
