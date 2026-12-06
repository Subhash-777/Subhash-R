'use client';
import { useState, useRef, useEffect, useMemo } from 'react';
import {
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Battery,
  Bell,
  Pipette,
  Image as ImageIcon,
  Power,
  Check,
  Lock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBattery } from '@/hooks/useBattery';
import { useAppStore, OverlayApp } from '@/store/app';
import { THEME_PRESETS, ThemeId } from '@/lib/theme/themeRegistry';
import { setGlobalMuted } from '@/lib/audio/playerSingleton';
import { PROJECTS } from '@/data/projects';
import { PAPERS } from '@/data/research';
import { ACHIEVEMENTS } from '@/data/resume';

export function SystemTray() {
  const { level } = useBattery();
  const {
    activeThemeId,
    setActiveThemeId,
    theme,
    toggleTheme,
    unlockedThemes,
    activeOverlayApp,
    setActiveOverlayApp,
    notificationCount,
    notificationsOpen,
    setNotificationsOpen,
    quickThemePickerOpen,
    setQuickThemePickerOpen,
    musicMuted,
  } = useAppStore();

  const pct = Math.round(level * 100);
  const notifRef = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  const dynamicNotifications = useMemo(() => {
    const notes: string[] = [];
    if (PROJECTS[0]) notes.push(`Latest ship: ${PROJECTS[0].name}`);
    if (PAPERS[0]) notes.push(`IEEE paper: ${PAPERS[0].title.slice(0, 42)}...`);
    if (ACHIEVEMENTS[1]) notes.push(`${ACHIEVEMENTS[1].title} — ${ACHIEVEMENTS[1].event}`);
    notes.push('Tip: Try Workspaces 6–10 or Ctrl+K for hidden OS apps');
    return notes;
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotificationsOpen(false);
      }
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setQuickThemePickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [setNotificationsOpen, setQuickThemePickerOpen]);

  const toggleOverlay = (app: OverlayApp) => {
    setActiveOverlayApp(activeOverlayApp === app ? null : app);
  };

  return (
    <div className="waybar-pill h-9 sm:h-11 px-1.5 sm:px-3.5 rounded-full flex items-center gap-0.5 sm:gap-2.5 shrink-0">
      {/* Eyedropper -> Quick Theme Picker */}
      <div className="relative" ref={pickerRef}>
        <button
          onClick={() => setQuickThemePickerOpen(!quickThemePickerOpen)}
          title="Quick Theme Picker"
          aria-label="Quick Theme Picker"
          className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
          style={{
            color: quickThemePickerOpen ? 'var(--os-primary)' : 'var(--os-text)',
          }}
        >
          <Pipette size={14} />
        </button>

        <AnimatePresence>
          {quickThemePickerOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              className="absolute right-0 top-10 sm:top-11 w-64 max-w-[calc(100vw-1.5rem)] rounded-2xl p-2.5 z-[60]"
              style={{
                background: 'var(--os-glass-strong)',
                backdropFilter: 'blur(28px)',
                border: '1px solid var(--os-glass-border)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
              }}
            >
              <div className="flex items-center justify-between px-2 py-1 mb-1">
                <span className="text-xs font-semibold text-[var(--os-text)]">Theme Presets</span>
                <button
                  onClick={() => {
                    setQuickThemePickerOpen(false);
                    setActiveOverlayApp('wallpapers');
                  }}
                  className="text-[0.6875rem] font-medium hover:underline"
                  style={{ color: 'var(--os-primary)' }}
                >
                  Open Studio
                </button>
              </div>
              <div className="space-y-1">
                {THEME_PRESETS.map((preset) => {
                  const isLocked = preset.secret && !unlockedThemes.includes(preset.id);
                  const isSelected = activeThemeId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => {
                        if (isLocked) return;
                        setActiveThemeId(preset.id as ThemeId);
                        setQuickThemePickerOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left transition-colors ${
                        isLocked
                          ? 'opacity-50 cursor-not-allowed'
                          : 'hover:bg-white/10 cursor-pointer'
                      }`}
                      style={isSelected ? { background: 'var(--os-chip-1)' } : undefined}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/20"
                          style={{ background: preset.dark.primary }}
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-[var(--os-text)] truncate">
                            {preset.name}
                          </div>
                          <div className="text-[0.625rem] text-[var(--os-muted)] truncate">
                            {isLocked ? 'Unlock via satella / rbd' : preset.interest}
                          </div>
                        </div>
                      </div>
                      {isSelected && <Check size={13} style={{ color: 'var(--os-primary)' }} />}
                      {isLocked && <Lock size={12} className="text-[var(--os-muted)]" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Wallpaper Studio Button (Workspace 8) */}
      <button
        onClick={() => toggleOverlay('wallpapers')}
        title="Wallpapers & Material You Studio (Workspace 8)"
        aria-label="Open Wallpapers Studio"
        className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
        style={{
          color: activeOverlayApp === 'wallpapers' ? 'var(--os-primary)' : 'var(--os-text)',
        }}
      >
        <ImageIcon size={14} />
      </button>

      {/* Sun / Moon Toggle (Same-Seed Light/Dark) */}
      <button
        onClick={toggleTheme}
        title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
        aria-label="Toggle Light/Dark Mode"
        className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10 text-[var(--os-text)]"
      >
        {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} style={{ color: 'var(--os-secondary)' }} />}
      </button>

      {/* Mute Toggle */}
      <button
        onClick={() => setGlobalMuted(!musicMuted)}
        title={musicMuted ? 'Unmute audio' : 'Mute audio'}
        aria-label="Toggle Audio Mute"
        className="hidden sm:flex w-7 h-7 rounded-full items-center justify-center transition-colors hover:bg-white/10"
        style={{ color: musicMuted ? 'var(--os-secondary)' : 'var(--os-text)' }}
      >
        {musicMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
      </button>

      {/* Battery Indicator */}
      <div
        className="hidden md:flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.6875rem] font-semibold"
        style={{
          background: 'rgba(52, 211, 153, 0.14)',
          color: 'var(--os-success)',
        }}
      >
        <Battery size={12} />
        <span>{pct}%</span>
      </div>

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => setNotificationsOpen(!notificationsOpen)}
          title="Notifications"
          aria-label="Toggle Notifications"
          className="relative w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10 text-[var(--os-text)]"
        >
          <Bell size={14} />
          {notificationCount > 0 && (
            <span
              className="absolute top-1 right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full"
              style={{ background: 'var(--os-secondary)' }}
            />
          )}
        </button>

        <AnimatePresence>
          {notificationsOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              className="absolute right-0 top-10 sm:top-11 w-72 max-w-[calc(100vw-1.5rem)] rounded-2xl p-3 z-[60]"
              style={{
                background: 'var(--os-glass-strong)',
                backdropFilter: 'blur(28px)',
                border: '1px solid var(--os-glass-border)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
              }}
            >
              <div className="text-xs font-semibold text-[var(--os-text)] mb-2 pb-1.5 border-b border-[var(--os-glass-border)]">
                System notifications
              </div>
              <div className="space-y-1.5 max-h-56 overflow-y-auto">
                {dynamicNotifications.map((msg, i) => (
                  <div
                    key={i}
                    className="text-xs text-[var(--os-muted)] p-2 rounded-xl bg-white/5 border border-[var(--os-glass-border)] leading-snug"
                  >
                    {msg}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Power Shutdown Outro Button */}
      <button
        onClick={() => toggleOverlay('shutdown')}
        title="System Shutdown / Contact"
        aria-label="Shutdown Session"
        className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
        style={{ color: 'var(--os-secondary)' }}
      >
        <Power size={14} />
      </button>
    </div>
  );
}
