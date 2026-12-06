'use client';
import Link from 'next/link';
import { Calendar as CalendarIcon } from 'lucide-react';
import { useState } from 'react';

const MILESTONES = [
  { day: 5, label: 'IConSCEPT 2024 · Best Paper (Jul 2024)', href: '/research', tone: 'secondary' as const },
  { day: 14, label: 'IEEE InC4 2025 · GAM-GMM Paper (Mar 2025)', href: '/research', tone: 'primary' as const },
  { day: 21, label: 'Skylark BI Agent · Text-to-SQL (Aug 2026)', href: '/projects', tone: 'tertiary' as const },
  { day: 28, label: 'MedSentry · Healthcare App (Oct 2026)', href: '/projects', tone: 'primary' as const },
];

export function MilestoneCalendar() {
  const [selected, setSelected] = useState(MILESTONES[0]);
  const today = new Date().getDate();
  const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

  return (
    <div className="glass-card p-3.5 w-full flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarIcon size={14} style={{ color: 'var(--os-primary)' }} />
          <span className="text-sm font-bold text-[var(--os-text)]">Milestone calendar</span>
        </div>
        <span className="text-[0.6875rem] text-[var(--os-muted)]">Tap dotted dates</span>
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {weekdays.map((w) => (
          <span key={w} className="text-[0.625rem] font-medium text-[var(--os-muted)] pb-1">
            {w}
          </span>
        ))}
        {Array.from({ length: 30 }).map((_, idx) => {
          const day = idx + 1;
          const milestone = MILESTONES.find((m) => m.day === day);
          const isToday = day === today;

          return (
            <button
              key={day}
              type="button"
              onClick={() => milestone && setSelected(milestone)}
              className={`relative h-7 lg:h-[1.55rem] rounded-lg text-[0.6875rem] flex items-center justify-center transition-colors ${
                milestone ? 'hover:bg-white/10 cursor-pointer font-semibold' : 'cursor-default opacity-75'
              }`}
              style={
                isToday
                  ? { backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)', fontWeight: 700 }
                  : { color: 'var(--os-text)' }
              }
            >
              {day}
              {milestone && !isToday && (
                <span
                  className="absolute bottom-0.5 w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor:
                      milestone.tone === 'secondary'
                        ? 'var(--os-secondary)'
                        : milestone.tone === 'tertiary'
                        ? 'var(--os-tertiary)'
                        : 'var(--os-primary)',
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Milestone Link */}
      <Link
        href={selected.href}
        className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-white/5 border border-[var(--os-glass-border)] hover:bg-white/10 transition-colors"
      >
        <span className="text-[0.6875rem] text-[var(--os-text)] truncate">{selected.label}</span>
        <span className="text-[0.625rem] font-semibold shrink-0 ml-2" style={{ color: 'var(--os-primary)' }}>
          Open →
        </span>
      </Link>
    </div>
  );
}
