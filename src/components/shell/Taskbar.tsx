'use client';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { SystemTray } from './SystemTray';
import { useLiveClock } from '@/hooks/useLiveClock';
import { useAppStore, OverlayApp } from '@/store/app';
import { getThemePreset } from '@/lib/theme/themeRegistry';
import { PLAYLIST } from '@/lib/audio/playerSingleton';

const ROUTE_WORKSPACES = [
  { num: 1, href: '/', label: 'Home' },
  { num: 2, href: '/projects', label: 'Projects' },
  { num: 3, href: '/research', label: 'Research' },
  { num: 4, href: '/resume', label: 'Resume' },
  { num: 5, href: '/contact', label: 'Contact' },
];

const UTILITY_WORKSPACES: { num: number; app: Exclude<OverlayApp, null | 'shutdown'>; label: string }[] = [
  { num: 6, app: 'shell', label: 'Shell (zsh)' },
  { num: 7, app: 'telemetry', label: 'Now & Telemetry' },
  { num: 8, app: 'wallpapers', label: 'Wallpapers Studio' },
  { num: 9, app: 'lab', label: 'AI / CV Lab' },
  { num: 10, app: 'lock', label: 'Lock Vault' },
];

export function Taskbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { formattedTime, formattedDate } = useLiveClock();
  const [centerHovered, setCenterHovered] = useState(false);

  const {
    activeThemeId,
    activeOverlayApp,
    setActiveOverlayApp,
    setWorkspaceDirection,
    setPaletteOpen,
    musicPlaying,
    musicTrackIdx,
  } = useAppStore();

  const preset = getThemePreset(activeThemeId);
  const currentTrack = PLAYLIST[musicTrackIdx] || PLAYLIST[0];
  const currentRouteIdx = ROUTE_WORKSPACES.findIndex((w) => w.href === pathname);

  const handleRouteSwitch = (href: string, targetIdx: number) => {
    setActiveOverlayApp(null);
    if (href === pathname) return;
    setWorkspaceDirection(targetIdx >= currentRouteIdx ? 1 : -1);
    router.push(href);
  };

  const handleUtilitySwitch = (app: Exclude<OverlayApp, null | 'shutdown'>) => {
    setActiveOverlayApp(activeOverlayApp === app ? null : app);
  };

  return (
    <header
      className="fixed left-2 sm:left-4 right-2 sm:right-4 z-50 flex items-center justify-between gap-2 pointer-events-none"
      style={{ top: 'calc(0.6rem + var(--sat, 0px))' }}
    >
      {/* ── ISLAND 1: WORKSPACES 1–10 (LEFT) ───────────────────────── */}
      <div className="pointer-events-auto waybar-pill h-9 sm:h-11 px-1.5 sm:px-3 rounded-full flex items-center gap-0.5 sm:gap-1 shrink-0">
        {ROUTE_WORKSPACES.map((ws, idx) => {
          const isActive = !activeOverlayApp && pathname === ws.href;
          return (
            <button
              key={ws.num}
              onClick={() => handleRouteSwitch(ws.href, idx)}
              title={`${ws.num}: ${ws.label}`}
              aria-label={`Workspace ${ws.num}: ${ws.label}`}
              className="relative w-6 h-6 sm:w-7 sm:h-7 rounded-full text-[0.6875rem] sm:text-xs font-semibold flex items-center justify-center transition-colors"
              style={{
                color: isActive ? 'var(--os-primary-fg)' : 'var(--os-text)',
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="waybar-ws-pill"
                  className="absolute inset-0 rounded-full -z-10"
                  style={{ background: 'var(--os-primary)' }}
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                />
              )}
              {ws.num}
            </button>
          );
        })}

        <span className="hidden lg:inline-block w-[1px] h-4 mx-1 bg-[var(--os-glass-border)]" />

        {/* Hidden utility workspaces 6-10 (dim like Hyprland) */}
        <div className="hidden lg:flex items-center gap-0.5">
          {UTILITY_WORKSPACES.map((ws) => {
            const isActive = activeOverlayApp === ws.app;
            return (
              <button
                key={ws.num}
                onClick={() => handleUtilitySwitch(ws.app)}
                title={`${ws.num}: ${ws.label}`}
                aria-label={`Workspace ${ws.num}: ${ws.label}`}
                className="relative w-7 h-7 rounded-full text-xs font-medium flex items-center justify-center transition-all hover:opacity-100"
                style={{
                  color: isActive ? 'var(--os-primary-fg)' : 'var(--os-muted)',
                  opacity: isActive ? 1 : 0.65,
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="waybar-ws-pill"
                    className="absolute inset-0 rounded-full -z-10"
                    style={{ background: 'var(--os-primary)' }}
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  />
                )}
                {ws.num}
              </button>
            );
          })}
        </div>

        {/* Mobile quick search button */}
        <button
          onClick={() => setPaletteOpen(true)}
          className="md:hidden ml-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[var(--os-primary)] hover:bg-white/10"
          aria-label="Open Search Palette"
        >
          <Search size={12} />
        </button>
      </div>

      {/* ── ISLAND 2: HOVER-EXPANDING STATUS & SPOTLIGHT PILL (CENTER) ── */}
      <div
        onMouseEnter={() => setCenterHovered(true)}
        onMouseLeave={() => setCenterHovered(false)}
        className="pointer-events-auto hidden md:flex waybar-pill h-10 sm:h-11 pl-4 pr-1.5 rounded-full items-center gap-2 transition-all duration-300 max-w-[490px]"
      >
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          aria-label="Status — click to open search"
          className="flex items-center gap-2.5 min-w-0 cursor-pointer py-1 focus:outline-none"
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{
              background: musicPlaying ? 'var(--os-primary)' : 'var(--os-secondary)',
              boxShadow: `0 0 8px ${musicPlaying ? 'var(--os-primary)' : 'var(--os-secondary)'}`,
            }}
          />
          <AnimatePresence mode="wait">
            {centerHovered ? (
              <motion.span
                key="hovered"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="text-xs font-medium text-[var(--os-text)] flex items-center gap-2 truncate"
              >
                <span>Open to work · Chennai</span>
                <span className="text-[var(--os-muted)]">·</span>
                <span style={{ color: 'var(--os-primary)' }}>⌘K Search</span>
              </motion.span>
            ) : musicPlaying ? (
              <motion.span
                key="playing"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="text-xs font-medium text-[var(--os-text)] truncate"
              >
                ▶ {currentTrack.title} · {currentTrack.artist}
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="text-xs font-medium text-[var(--os-text)] flex items-center gap-2 truncate"
              >
                <span>{formattedDate}</span>
                <span className="text-[var(--os-muted)]">·</span>
                <span>{formattedTime.toLowerCase()}</span>
                <span className="text-[var(--os-muted)] hidden xl:inline">·</span>
                <span className="text-[var(--os-muted)] hidden xl:inline">{preset.waybarCenterLabel}</span>
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* Pipe Divider + Dedicated Search Icon Button */}
        <span
          className="h-4 w-px bg-[var(--os-glass-border)] shrink-0 ml-0.5"
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          aria-label="Open search bar (Ctrl+K)"
          title="Search (Ctrl+K)"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[var(--os-muted)] hover:text-[var(--os-primary)] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
        >
          <Search size={13} />
        </button>
      </div>

      {/* ── ISLAND 3: SYSTEM TRAY (RIGHT) ──────────────────────────── */}
      <div className="pointer-events-auto">
        <SystemTray />
      </div>
    </header>
  );
}
