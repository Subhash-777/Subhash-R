'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CookieClock } from '@/components/widgets/CookieClock';
import { MusicPlayer } from '@/components/widgets/MusicPlayer';
import { TerminalBio } from '@/components/widgets/TerminalBio';
import { MilestoneCalendar } from '@/components/widgets/MilestoneCalendar';
import { ProfileOrbit } from '@/components/home/ProfileOrbit';
import { WhoamiCard } from '@/components/home/WhoamiCard';
import { SkillsPanel } from '@/components/home/SkillsPanel';
import { Clock, Terminal, Music, Calendar as CalendarIcon } from 'lucide-react';

export default function Home() {
  const [activeWidgetTab, setActiveWidgetTab] = useState<'clock' | 'music' | 'calendar' | 'terminal'>('clock');
  const [desktopSideMode, setDesktopSideMode] = useState<'calendar' | 'terminal'>('calendar');

  return (
    <div className="w-full h-full overflow-y-auto px-4 py-2 lg:py-2 flex flex-col">
      <div className="w-full max-w-[88rem] mx-auto lg:my-auto lg:grid lg:grid-cols-[20.75rem_1fr_22rem] gap-5 xl:gap-6 lg:py-1 lg:px-4 items-stretch">
        {/* --- DESKTOP LEFT COLUMN (Widgets) --- */}
        <div className="hidden lg:flex flex-col w-full h-full justify-between gap-3 py-0.5">
          <CookieClock />
          <MusicPlayer />
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[0.6875rem] font-medium text-[var(--os-muted)]">Desktop widget</span>
              <div className="flex items-center gap-1 p-0.5 rounded-full bg-white/5 border border-[var(--os-glass-border)]">
                <button
                  onClick={() => setDesktopSideMode('calendar')}
                  className="px-2.5 py-0.5 rounded-full text-[0.6875rem] font-medium transition-colors"
                  style={
                    desktopSideMode === 'calendar'
                      ? { backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }
                      : { color: 'var(--os-muted)' }
                  }
                >
                  Calendar
                </button>
                <button
                  onClick={() => setDesktopSideMode('terminal')}
                  className="px-2.5 py-0.5 rounded-full text-[0.6875rem] font-medium transition-colors"
                  style={
                    desktopSideMode === 'terminal'
                      ? { backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }
                      : { color: 'var(--os-muted)' }
                  }
                >
                  Shell
                </button>
              </div>
            </div>
            {desktopSideMode === 'calendar' ? <MilestoneCalendar /> : <TerminalBio />}
          </div>
        </div>

        {/* --- DESKTOP CENTER COLUMN (Rim-Lit Portrait Hero) --- */}
        <div className="hidden lg:flex items-center justify-center relative min-h-0">
          <ProfileOrbit />
        </div>

        {/* --- DESKTOP RIGHT COLUMN (Identity & Core Stack) --- */}
        <div className="hidden lg:flex flex-col justify-between gap-4 w-full h-full py-1">
          <WhoamiCard />
          <SkillsPanel />
        </div>

        {/* --- MOBILE INTEGRATED LAYOUT (< lg) --- */}
        <div className="flex flex-col lg:hidden w-full max-w-[500px] mx-auto gap-4 pb-24 pt-1">
          <div className="w-full relative flex justify-center pt-1">
            <ProfileOrbit />
          </div>

          <WhoamiCard />
          <SkillsPanel />

          <div className="w-full glass-card p-3.5 sm:p-4 flex flex-col gap-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-[var(--os-glass-border)] pb-3">
              <span className="text-xs font-semibold text-[var(--os-text)]">System widgets</span>
              <div className="w-full sm:w-auto grid grid-cols-4 sm:flex items-center gap-1 bg-black/25 p-1 rounded-full border border-[var(--os-glass-border)]">
                {[
                  { id: 'clock' as const, label: 'Clock', Icon: Clock },
                  { id: 'music' as const, label: 'Music', Icon: Music },
                  { id: 'calendar' as const, label: 'Dates', Icon: CalendarIcon },
                  { id: 'terminal' as const, label: 'Shell', Icon: Terminal },
                ].map(({ id, label, Icon }) => {
                  const active = activeWidgetTab === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setActiveWidgetTab(id)}
                      className="flex items-center justify-center gap-1 px-2 py-1.5 sm:px-2.5 sm:py-1 rounded-full text-[0.6875rem] font-medium transition-all min-w-0"
                      style={
                        active
                          ? { backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }
                          : { color: 'var(--os-muted)' }
                      }
                    >
                      <Icon size={12} className="shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center items-center py-1">
              <AnimatePresence mode="wait">
                {activeWidgetTab === 'clock' && (
                  <motion.div
                    key="clock"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="w-full"
                  >
                    <CookieClock />
                  </motion.div>
                )}
                {activeWidgetTab === 'music' && (
                  <motion.div
                    key="music"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="w-full"
                  >
                    <MusicPlayer />
                  </motion.div>
                )}
                {activeWidgetTab === 'calendar' && (
                  <motion.div
                    key="calendar"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="w-full"
                  >
                    <MilestoneCalendar />
                  </motion.div>
                )}
                {activeWidgetTab === 'terminal' && (
                  <motion.div
                    key="terminal"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="w-full"
                  >
                    <TerminalBio />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
