'use client';
// src/components/search/SearchBarTrigger.tsx
// Taskbar search pill — opens the command palette on click

import { Search, Command } from 'lucide-react';
import { useAppStore } from '@/store/app';

export function SearchBarTrigger() {
  const setPaletteOpen = useAppStore((s) => s.setPaletteOpen);

  return (
    <button
      onClick={() => setPaletteOpen(true)}
      className="w-full h-8 rounded-full border border-[var(--os-glass-border)] transition-all cursor-text
        flex items-center gap-2 px-3 hover:border-[var(--os-primary)]/40 hover:bg-white/[0.04]
        group focus:outline-none focus:border-[var(--os-primary)]/50"
      style={{
        background: 'rgba(255,255,255,0.03)',
        boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.2)',
      }}
      aria-label="Open command palette (Ctrl+K)"
    >
      <Search
        size={13}
        className="text-[var(--os-muted)] group-hover:text-[var(--os-primary)] transition-colors shrink-0"
      />
      <span className="text-[0.6875rem] text-[var(--os-muted)] group-hover:text-[var(--os-text)] transition-colors flex-1 text-left truncate">
        Search anything...
      </span>
      <kbd className="hidden sm:inline-flex items-center gap-0.5 text-[0.5625rem] text-[var(--os-muted)] bg-white/5 border border-[var(--os-glass-border)] px-1.5 py-0.5 rounded font-mono shrink-0">
        <Command size={9} />K
      </kbd>
    </button>
  );
}
