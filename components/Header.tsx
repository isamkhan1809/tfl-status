'use client';

interface HeaderProps {
  onRefresh?: () => void;
  canRefresh: boolean;
}

export default function Header({ onRefresh, canRefresh }: HeaderProps) {
  return (
    <header className="h-14 border-b border-white/5 bg-[#0D0D0D]/80 backdrop-blur-md flex items-center justify-between px-4 flex-shrink-0 z-10">
      {/* Left: branding */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6C47FF] to-[#9B79FF] flex items-center justify-center shadow-lg shadow-purple-900/30">
          <span className="text-sm">🚇</span>
        </div>
        <div>
          <h1 className="text-sm font-bold text-white tracking-tight">TFL Status</h1>
          <p className="text-[10px] text-white/40 leading-none">London Transport</p>
        </div>
      </div>

      {/* Center: live indicator */}
      <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
        <span className="text-[11px] font-medium text-green-400">Live</span>
      </div>

      {/* Right: refresh */}
      <button
        onClick={onRefresh}
        disabled={!canRefresh}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-white/60 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Refresh
      </button>
    </header>
  );
}
