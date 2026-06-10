'use client';

import { useState } from 'react';

interface SidebarProps {
  onQuery: (query: string) => void;
  recentQueries: string[];
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_FILTERS = [
  { label: 'All Services', icon: '🗺️', query: 'Show all TFL services' },
  { label: 'Tube Lines', icon: '🚇', query: 'Show all tube lines' },
  { label: 'Overground', icon: '🚆', query: 'Show overground status' },
  { label: 'National Rail', icon: '🚄', query: 'Show national rail status' },
  { label: 'Elizabeth Line', icon: '⚡', query: 'Elizabeth line status' },
];

const POPULAR_LINES = [
  { label: 'Jubilee', color: '#A0A5A9', query: 'Jubilee line status' },
  { label: 'Victoria', color: '#0098D4', query: 'Victoria line status' },
  { label: 'Central', color: '#E32017', query: 'Central line status' },
  { label: 'Northern', color: '#333', query: 'Northern line status' },
  { label: 'Piccadilly', color: '#003688', query: 'Piccadilly line status' },
  { label: 'Bakerloo', color: '#B36305', query: 'Bakerloo line status' },
];

export default function Sidebar({ onQuery, recentQueries, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:relative inset-y-0 left-0 z-30 lg:z-auto
          w-64 bg-[#0D0D0D] border-r border-white/5 flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo area */}
        <div className="p-4 border-b border-white/5">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6C47FF] to-[#9B79FF] flex items-center justify-center shadow-lg shadow-purple-900/40">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
                <circle cx="12" cy="12" r="10" />
                <rect x="3" y="10" width="18" height="4" rx="2" fill="#1A1A2E" />
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">TFL Status</h2>
              <p className="text-[10px] text-white/40">Live service checker</p>
            </div>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-5">
          {/* Quick filters */}
          <div>
            <p className="text-[10px] font-semibold text-white/30 uppercase tracking-wider mb-2 px-1">Quick Filters</p>
            <div className="space-y-1">
              {QUICK_FILTERS.map(filter => (
                <button
                  key={filter.label}
                  onClick={() => { onQuery(filter.query); onClose(); }}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left hover:bg-white/5 active:bg-white/10 transition-colors duration-150 group"
                >
                  <span className="text-base">{filter.icon}</span>
                  <span className="text-sm text-white/70 group-hover:text-white transition-colors">{filter.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Popular lines */}
          <div>
            <p className="text-[10px] font-semibold text-white/30 uppercase tracking-wider mb-2 px-1">Popular Lines</p>
            <div className="grid grid-cols-2 gap-1.5">
              {POPULAR_LINES.map(line => (
                <button
                  key={line.label}
                  onClick={() => { onQuery(line.query); onClose(); }}
                  className="flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-white/5 active:bg-white/10 transition-colors duration-150 group"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: line.color }}
                  />
                  <span className="text-xs text-white/60 group-hover:text-white transition-colors truncate">{line.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recent queries */}
          {recentQueries.length > 0 && (
            <div>
              <p className="text-[10px] font-semibold text-white/30 uppercase tracking-wider mb-2 px-1">Recent</p>
              <div className="space-y-1">
                {recentQueries.slice(0, 5).map((q, i) => (
                  <button
                    key={i}
                    onClick={() => { onQuery(q); onClose(); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left hover:bg-white/5 transition-colors duration-150 group"
                  >
                    <svg className="w-3 h-3 text-white/20 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-xs text-white/50 group-hover:text-white/80 transition-colors truncate">{q}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/5">
          <p className="text-[10px] text-white/20 text-center">Data from TFL Open API</p>
          <p className="text-[10px] text-white/15 text-center">Updates every 60 seconds</p>
        </div>
      </aside>
    </>
  );
}
