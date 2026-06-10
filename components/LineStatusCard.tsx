'use client';

import { useState } from 'react';
import { LineStatus } from '@/types';
import StatusBadge from './StatusBadge';

interface LineStatusCardProps {
  line: LineStatus;
}

function getModeIcon(mode: string) {
  switch (mode) {
    case 'tube': return '🚇';
    case 'overground': return '🚆';
    case 'national-rail': return '🚄';
    case 'elizabeth-line': return '⚡';
    default: return '🚉';
  }
}

export default function LineStatusCard({ line }: LineStatusCardProps) {
  const [expanded, setExpanded] = useState(false);
  const primaryStatus = line.statuses[0];
  const hasDisruption = primaryStatus && primaryStatus.statusSeverity !== 10;
  const hasReason = primaryStatus?.reason;

  return (
    <div
      className="rounded-xl border border-white/5 overflow-hidden transition-all duration-200 hover:border-white/10 hover:shadow-lg hover:shadow-black/20"
      style={{ background: 'rgba(255,255,255,0.03)' }}
    >
      <div
        className={`flex items-center gap-3 p-3 ${hasReason ? 'cursor-pointer' : ''}`}
        onClick={() => hasReason && setExpanded(!expanded)}
      >
        {/* Line color stripe */}
        <div
          className="w-1 self-stretch rounded-full flex-shrink-0"
          style={{ backgroundColor: line.lineColor, minHeight: '36px' }}
        />

        {/* Icon + name */}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-sm">{getModeIcon(line.mode)}</span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{line.name}</p>
            {line.statuses.length > 1 && (
              <p className="text-xs text-white/40">{line.statuses.length} status updates</p>
            )}
          </div>
        </div>

        {/* Status badge */}
        <div className="flex flex-col gap-1 items-end flex-shrink-0">
          {line.statuses.slice(0, 2).map((s, i) => (
            <StatusBadge
              key={i}
              severity={s.statusSeverity}
              description={s.statusSeverityDescription}
            />
          ))}
        </div>

        {/* Expand arrow */}
        {hasReason && (
          <span className={`text-white/30 text-xs transition-transform duration-200 ${expanded ? 'rotate-180' : ''} ml-1`}>
            ▼
          </span>
        )}
      </div>

      {/* Disruption reason */}
      {expanded && hasDisruption && hasReason && (
        <div className="px-4 pb-3 pt-1 border-t border-white/5">
          <p className="text-xs text-white/60 leading-relaxed">{primaryStatus.reason}</p>
        </div>
      )}
    </div>
  );
}
