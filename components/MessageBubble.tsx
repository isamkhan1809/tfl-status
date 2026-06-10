'use client';

import { ChatMessage } from '@/types';
import LineStatusCard from './LineStatusCard';

interface MessageBubbleProps {
  message: ChatMessage;
}

function formatContent(text: string) {
  // Convert **bold** and newlines to JSX
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }
    // Handle newlines
    const lines = part.split('\n');
    return lines.map((line, j) => (
      <span key={`${i}-${j}`}>
        {line}
        {j < lines.length - 1 && <br />}
      </span>
    ));
  });
}

function groupLinesByMode(lines: ChatMessage['lines']) {
  if (!lines || lines.length === 0) return null;

  const groups: Record<string, typeof lines> = {};
  for (const line of lines) {
    const key = line.mode;
    if (!groups[key]) groups[key] = [];
    groups[key].push(line);
  }
  return groups;
}

const MODE_LABELS: Record<string, string> = {
  tube: '🚇 Tube',
  'elizabeth-line': '⚡ Elizabeth Line',
  overground: '🚆 Overground',
  'national-rail': '🚄 National Rail',
};

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  if (message.isLoading) {
    return (
      <div className="flex items-end gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center flex-shrink-0 shadow-lg">
          <span className="text-xs">🚇</span>
        </div>
        <div className="bg-[#1A1A2E] border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    );
  }

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%] bg-gradient-to-br from-[#6C47FF] to-[#5535E0] text-white rounded-2xl rounded-br-sm px-4 py-3 shadow-lg shadow-purple-900/20">
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>
      </div>
    );
  }

  const groups = groupLinesByMode(message.lines);

  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center flex-shrink-0 shadow-lg mt-0.5">
        <span className="text-xs">🚇</span>
      </div>
      <div className="flex-1 min-w-0 space-y-3">
        {/* Message text */}
        <div className="bg-[#1A1A2E] border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
          <p className="text-sm text-white/85 leading-relaxed">{formatContent(message.content)}</p>
        </div>

        {/* Line status cards grouped by mode */}
        {groups && Object.entries(groups).map(([mode, lines]) => (
          <div key={mode} className="space-y-1.5">
            {Object.keys(groups).length > 1 && (
              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider pl-1">
                {MODE_LABELS[mode] ?? mode}
              </p>
            )}
            <div className="grid gap-1.5">
              {lines.map(line => (
                <LineStatusCard key={line.id} line={line} />
              ))}
            </div>
          </div>
        ))}

        {/* Timestamp */}
        <p className="text-xs text-white/25 pl-1">
          {message.timestamp.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })}
        </p>
      </div>
    </div>
  );
}
