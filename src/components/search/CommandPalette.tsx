'use client';
// src/components/search/CommandPalette.tsx
// Full command palette overlay — the brain of SubhashOS search

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Command } from 'cmdk';
import {
  Search,
  Terminal,
  Sparkles,
  HelpCircle,
  Hash,
  X,
  ArrowUp,
  ArrowDown,
  CornerDownLeft,
  Home,
  FolderGit2,
  FlaskConical,
  FileText,
  Mail,
  Activity,
  Image as ImageIcon,
  Lock,
  Sun,
  Moon,
} from 'lucide-react';
import { useAppStore, OverlayApp } from '@/store/app';
import { usePathname, useRouter } from 'next/navigation';
import { getThemePreset } from '@/lib/theme/themeRegistry';
import { routeInput } from '@/lib/search/inputRouter';
import { fuzzySearch, searchByCategory } from '@/lib/search/fuse';
import { findCommand, getAllCommands } from '@/lib/search/commandRegistry';
import { findEasterEgg } from '@/lib/search/easterEggRegistry';
import { checkWitchFactorCombo, incrementDeathCount, prefersReducedMotion } from '@/lib/search/easterEggEngine';
import { buildHelpSections } from '@/lib/search/helpIndex';
import { PaletteResults } from './PaletteResults';
import { PaletteHelpView } from './PaletteHelpView';
import { PaletteAIResponse } from './PaletteAIResponse';
import type { InputMode, SearchableItem, SearchResult } from '@/lib/search/types';

const MODE_ICONS = {
  search: Search,
  command: Terminal,
  ai: Sparkles,
  help: HelpCircle,
  category: Hash,
};

const MODE_LABELS: Record<InputMode, string> = {
  search: 'Spotlight',
  command: 'Command',
  ai: 'AI Ask',
  help: 'Help',
  category: 'Filter',
};

const WORKSPACE_TILES: {
  num: number;
  label: string;
  sub: string;
  href?: string;
  app?: Exclude<OverlayApp, null | 'shutdown'>;
  icon: typeof Home;
}[] = [
  { num: 1, label: 'Home', sub: 'Desktop', href: '/', icon: Home },
  { num: 2, label: 'Projects', sub: 'Repos', href: '/projects', icon: FolderGit2 },
  { num: 3, label: 'Research', sub: 'IEEE', href: '/research', icon: FlaskConical },
  { num: 4, label: 'Resume', sub: 'ATS PDF', href: '/resume', icon: FileText },
  { num: 5, label: 'Contact', sub: 'Connect', href: '/contact', icon: Mail },
  { num: 6, label: 'Shell', sub: 'zsh', app: 'shell', icon: Terminal },
  { num: 7, label: 'Telemetry', sub: 'Now', app: 'telemetry', icon: Activity },
  { num: 8, label: 'Wallpapers', sub: 'Themes', app: 'wallpapers', icon: ImageIcon },
  { num: 9, label: 'AI Lab', sub: 'Lab', app: 'lab', icon: Sparkles },
  { num: 10, label: 'Lock', sub: 'Vault', app: 'lock', icon: Lock },
];

export function CommandPalette() {
  const {
    paletteOpen,
    setPaletteOpen,
    setActiveEgg,
    unlockAchievement,
    addToast,
    setBootComplete,
    activeThemeId,
    theme,
    toggleTheme,
    activeOverlayApp,
    setActiveOverlayApp,
  } = useAppStore();
  const router = useRouter();
  const pathname = usePathname();
  const activePreset = getThemePreset(activeThemeId);
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<InputMode>('search');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [vimMode, setVimMode] = useState(false);
  const [vimBuffer, setVimBuffer] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard shortcut listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setPaletteOpen(!paletteOpen);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [paletteOpen, setPaletteOpen]);

  // Reset state when opened
  useEffect(() => {
    if (paletteOpen) {
      setQuery('');
      setTerminalOutput([]);
      setVimMode(false);
      setVimBuffer('');
    }
  }, [paletteOpen]);

  // Route input to determine mode
  useEffect(() => {
    const { mode: newMode } = routeInput(query);
    setMode(newMode);
    setTerminalOutput([]);
  }, [query]);

  // Compute search results
  const results = useMemo((): SearchResult[] => {
    if (!query.trim() || mode === 'help' || mode === 'ai') return [];

    const { cleanedQuery } = routeInput(query);

    if (mode === 'category') {
      const items = searchByCategory(cleanedQuery);
      return items.map((item) => ({ item, score: 0 }));
    }

    if (mode === 'command') {
      const cmds = getAllCommands().filter(
        (c) =>
          c.label.toLowerCase().includes(cleanedQuery.toLowerCase()) ||
          c.aliases.some((a) => a.includes(cleanedQuery.toLowerCase())) ||
          c.keywords.some((k) => k.includes(cleanedQuery.toLowerCase()))
      );
      return cmds.map((c) => ({
        item: {
          id: `cmd-${c.id}`,
          title: c.label,
          description: c.description,
          tags: c.keywords,
          type: c.category === 'easter-egg' ? ('easter-egg' as const) : ('command' as const),
          aliases: c.aliases,
          icon: c.icon,
        },
        score: 0,
      }));
    }

    return fuzzySearch(cleanedQuery, 20);
  }, [query, mode]);

  // Featured quick actions for empty state (paired below the 10-workspace overview grid)
  const emptyStateItems = useMemo(() => {
    const featuredIds = ['download-resume', 'wallpapers', 'whoami', 'achievements', 'help'];
    const allCmds = getAllCommands();
    return featuredIds
      .map((id) => allCmds.find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .map((c) => ({
        item: {
          id: `cmd-${c.id}`,
          title: c.label,
          description: c.description,
          tags: c.keywords,
          type: 'command' as const,
          aliases: c.aliases,
          icon: c.icon,
        } as SearchableItem,
        score: 0,
      }));
  }, []);

  const displayResults = query.trim() ? results : emptyStateItems;

  const executeCommand = useCallback(
    (cmd: ReturnType<typeof findCommand>) => {
      if (!cmd) return;

      // Track in history
      setCommandHistory((h) => [cmd.label, ...h].slice(0, 10));

      // Navigation commands
      const navRoutes: Record<string, string> = {
        home: '/',
        projects: '/projects',
        research: '/research',
        resume: '/resume',
        contact: '/contact',
        'download-resume': '/resume',
      };

      if (navRoutes[cmd.id]) {
        setPaletteOpen(false);
        setActiveOverlayApp(null);
        router.push(navRoutes[cmd.id]);
        return;
      }

      // Help / utility
      if (cmd.id === 'help' || cmd.id === 'shortcuts') {
        setQuery('help');
        return;
      }

      if (cmd.id === 'achievements') {
        const achievements = useAppStore.getState().achievements;
        setTerminalOutput(
          achievements.length > 0
            ? ['> Unlocked achievements:', ...achievements.map((a) => `  [ok] ${a}`)]
            : ['No achievements unlocked yet. Explore Easter eggs in help!']
        );
        return;
      }

      if (cmd.id === 'clear') {
        setQuery('');
        setTerminalOutput([]);
        return;
      }

      if (cmd.id === 'wallpapers') {
        setPaletteOpen(false);
        useAppStore.getState().setActiveOverlayApp('wallpapers');
        return;
      }

      const themeCmdMap: Record<string, any> = {
        'theme-pitlane': 'pitlane-rain',
        'theme-moonlit': 'moonlit-web',
        'theme-grandline': 'grand-line-dawn',
        'theme-seireitei': 'seireitei-ink',
        'theme-tactical': 'tactical-hud',
        'theme-cinema': '35mm-tungsten',
      };
      if (themeCmdMap[cmd.id]) {
        useAppStore.getState().setActiveThemeId(themeCmdMap[cmd.id]);
        setPaletteOpen(false);
        return;
      }

      // Easter egg commands
      const eggOverlays = ['noir', 'binks', 'return-by-death', 'satella', 'gear5'];
      if (eggOverlays.includes(cmd.id)) {
        // Witch factor combo check
        const comboUnlocked = checkWitchFactorCombo(cmd.id);
        if (comboUnlocked) {
          unlockAchievement('witch-factor');
          addToast({
            id: `toast-${Date.now()}`,
            type: 'achievement',
            title: '🔮 Authority Bearer',
            message: 'Witch Factor Combo unlocked!',
            icon: '🔮',
          });
        }

        const egg = findEasterEgg(cmd.id);
        if (egg) {
          unlockAchievement(egg.achievementId);
          addToast({
            id: `toast-${Date.now()}`,
            type: 'achievement',
            title: `${egg.achievementName}`,
            message: `Easter egg "${egg.name}" discovered!`,
            icon: '🥚',
          });
        }

        if (cmd.id === 'return-by-death') {
          incrementDeathCount();
          setPaletteOpen(false);
          if (!prefersReducedMotion()) {
            setActiveEgg('return-by-death');
          } else {
            setBootComplete(false);
            setTimeout(() => setBootComplete(true), 3000);
          }
          return;
        }

        setPaletteOpen(false);
        if (!prefersReducedMotion()) {
          setActiveEgg(cmd.id as any);
        }
        return;
      }

      // Vim mode
      if (cmd.id === 'vim') {
        setVimMode(true);
        setVimBuffer('');
        setTerminalOutput([
          '~',
          '~ VIM - Vi IMproved',
          '~ SubhashOS Edition',
          '~ type :q! to quit',
          '"about.txt" [New File]',
        ]);
        unlockAchievement('vim-escape');
        return;
      }

      if (cmd.id === 'help-me') {
        const lines = cmd.run() as string[];
        setTerminalOutput(lines);
        setTimeout(() => {
          setPaletteOpen(false);
          router.push('/contact');
        }, 3000);
        return;
      }

      if (cmd.id === 'laugh-tale') {
        setTerminalOutput(['> Coordinates confirmed: Laugh Tale reached.', '> The One Piece... is REAL! 🏝️']);
        unlockAchievement('laugh-tale');
        addToast({
          id: `toast-${Date.now()}`,
          type: 'achievement',
          title: '🏝️ Pirate King',
          message: 'You found Laugh Tale!',
          icon: '🏝️',
        });
        import('canvas-confetti').then((confettiModule) => {
          const confetti = confettiModule.default;
          confetti({ particleCount: 150, spread: 180, origin: { y: 0.6 } });
        });
        return;
      }

      if (cmd.id === 'gear5') {
        setPaletteOpen(false);
        setActiveEgg('gear5');
        unlockAchievement('gear5');
        addToast({ id: `toast-${Date.now()}`, type: 'achievement', title: '☀️ Sun God Nika', message: 'Gear 5!', icon: '☀️' });
        return;
      }

      const output = cmd.run();
      if (typeof output === 'string') setTerminalOutput([output]);
      else if (Array.isArray(output)) setTerminalOutput(output);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router, setPaletteOpen, setActiveEgg, unlockAchievement, addToast, setBootComplete]
  );

  const executeResult = useCallback((result: SearchResult) => {
    const item = result.item;
    if (item.type === 'command' || item.type === 'easter-egg') {
      const cmdId = item.id.replace('cmd-', '');
      const cmd = findCommand(cmdId) || findCommand(item.title);
      if (cmd) executeCommand(cmd);
      return;
    }
    if (item.route) {
      setPaletteOpen(false);
      router.push(item.route);
    }
  }, [router, setPaletteOpen, executeCommand]);

  const handleVimInput = useCallback((e: React.KeyboardEvent) => {
    if (!vimMode) return;
    e.preventDefault();
    if (e.key === 'Escape') { setVimBuffer(''); return; }
    if (e.key === 'Enter') {
      if ([':q!', ':wq', ':q'].includes(vimBuffer)) {
        setVimMode(false);
        setVimBuffer('');
        setTerminalOutput([...terminalOutput, '> Escaped Vim!']);
        unlockAchievement('vim-escape');
        addToast({ id: `toast-${Date.now()}`, type: 'achievement', title: '📟 Vim Escapist', message: 'Successfully exited Vim!', icon: '📟' });
      } else {
        setTerminalOutput([...terminalOutput, `E492: Not an editor command: ${vimBuffer}`]);
        setVimBuffer('');
      }
      return;
    }
    if (e.key === 'Backspace') setVimBuffer((b) => b.slice(0, -1));
    else if (e.key.length === 1) setVimBuffer((b) => b + e.key);
  }, [vimMode, vimBuffer, terminalOutput, unlockAchievement, addToast]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (vimMode) {
        handleVimInput(e);
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        setPaletteOpen(false);
        return;
      }

      if (e.key === 'Enter' && mode === 'command') {
        const { cleanedQuery } = routeInput(query);
        const cmd = findCommand(cleanedQuery);
        if (cmd) {
          executeCommand(cmd);
        }
      }
    },
    [vimMode, handleVimInput, mode, query, executeCommand, setPaletteOpen]
  );

  const handleTileClick = (tile: (typeof WORKSPACE_TILES)[number]) => {
    setPaletteOpen(false);
    if (tile.href) {
      setActiveOverlayApp(null);
      router.push(tile.href);
    } else if (tile.app) {
      setActiveOverlayApp(tile.app);
    }
  };

  const ModeIcon = MODE_ICONS[mode];

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {paletteOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[9990] bg-black/40 backdrop-blur-md"
            onClick={() => setPaletteOpen(false)}
          />

          {/* Palette — two-tier Hyprland launcher centered cleanly outside transforms */}
          <div className="fixed inset-0 z-[9991] flex items-start sm:items-center justify-center pt-[6vh] sm:pt-0 px-3 sm:px-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto w-full max-w-[46.25rem]"
            >
              <Command
                label="Command Palette"
                className="w-full flex flex-col gap-3"
                shouldFilter={false}
                loop
              >
                {/* Tier 1: Top Floating Spotlight Pill — unified focus glow on outer capsule, zero inner input border */}
                <div
                  className="group/pill flex items-center gap-3 px-4 py-2.5 rounded-full border shadow-2xl transition-all duration-200 focus-within:border-[color-mix(in_srgb,var(--os-primary)_38%,var(--os-glass-border))]"
                  style={{
                    background: 'var(--os-glass-strong)',
                    backdropFilter: 'blur(36px)',
                    WebkitBackdropFilter: 'blur(36px)',
                    borderColor: 'var(--os-glass-border)',
                    boxShadow: '0 22px 54px -14px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-colors"
                    style={{
                      background: mode === 'search' ? 'rgba(255,255,255,0.06)' : 'var(--os-chip-1)',
                      color: 'var(--os-primary)',
                    }}
                  >
                    <ModeIcon size={15} />
                  </div>
                  <Command.Input
                    autoFocus
                    value={vimMode ? vimBuffer : query}
                    onValueChange={(v) => { if (!vimMode) setQuery(v); }}
                    onKeyDown={handleKeyDown}
                    placeholder={vimMode ? ':' : 'Search workspaces, projects, > commands, or ask AI...'}
                    className="spotlight-input flex-1 min-w-0 bg-transparent border-0 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 text-[0.9375rem] font-normal tracking-tight text-[var(--os-text)] placeholder:text-[var(--os-muted)]/75 caret-[var(--os-primary)]"
                    autoComplete="off"
                    spellCheck={false}
                  />

                  {query.trim().length > 0 && !vimMode && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      title="Clear search"
                      aria-label="Clear search"
                      className="text-[0.6875rem] font-medium px-2 py-0.5 rounded-full bg-white/5 hover:bg-white/10 text-[var(--os-muted)] hover:text-[var(--os-text)] transition-colors shrink-0"
                    >
                      Clear
                    </button>
                  )}

                  {/* Inline Launcher Utility Buttons */}
                  <div className="flex items-center gap-1 shrink-0 pl-2 border-l border-[var(--os-glass-border)]">
                    <button
                      type="button"
                      onClick={() => {
                        setPaletteOpen(false);
                        setActiveOverlayApp('wallpapers');
                      }}
                      title="Open Wallpapers Studio"
                      aria-label="Open Wallpapers Studio"
                      className="w-8 h-8 rounded-full hidden sm:flex items-center justify-center text-[var(--os-muted)] hover:text-[var(--os-primary)] hover:bg-white/10 transition-colors"
                    >
                      <ImageIcon size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                      aria-label="Toggle Light/Dark theme"
                      className="w-8 h-8 rounded-full hidden sm:flex items-center justify-center text-[var(--os-muted)] hover:text-[var(--os-primary)] hover:bg-white/10 transition-colors"
                    >
                      {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuery(mode === 'command' ? '' : '>')}
                      title="Command Mode (>)"
                      aria-label="Toggle Command Mode"
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                      style={{
                        background: mode === 'command' ? 'var(--os-chip-2)' : 'transparent',
                        color: mode === 'command' ? 'var(--os-secondary)' : 'var(--os-muted)',
                      }}
                    >
                      <Terminal size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuery('Who is Subhash?')}
                      title="Ask AI Assistant"
                      aria-label="Ask AI Assistant"
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                      style={{
                        background: mode === 'ai' ? 'var(--os-chip-1)' : 'transparent',
                        color: mode === 'ai' ? 'var(--os-primary)' : 'var(--os-muted)',
                      }}
                    >
                      <Sparkles size={15} />
                    </button>
                    {mode !== 'search' && (
                      <span
                        className="hidden md:inline-flex text-[0.625rem] font-medium px-2.5 py-1 rounded-full border border-[var(--os-glass-border)]"
                        style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}
                      >
                        {MODE_LABELS[mode]}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setPaletteOpen(false)}
                      aria-label="Close launcher"
                      className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 text-[var(--os-muted)] hover:text-[var(--os-text)] transition-colors"
                    >
                      <X size={15} />
                    </button>
                  </div>
                </div>

                {/* Tier 2: Frosted Overview Grid + Command Results Card */}
                <div
                  className="rounded-3xl overflow-hidden border shadow-2xl"
                  style={{
                    background: 'var(--os-glass-strong)',
                    backdropFilter: 'blur(36px)',
                    WebkitBackdropFilter: 'blur(36px)',
                    borderColor: 'var(--os-glass-border)',
                    boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.72)',
                  }}
                >
                  {/* Scrollable Content Area */}
                  <div className="max-h-[min(470px,66vh)] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {/* Terminal Output */}
                    {terminalOutput.length > 0 && (
                      <div className="px-5 py-4 border-b border-[var(--os-glass-border)]">
                        <div className="font-mono text-[0.6875rem] space-y-0.5">
                          {terminalOutput.map((line, i) => (
                            <div
                              key={i}
                              className={line.startsWith('[') ? 'text-emerald-400' : 'text-[var(--os-muted)]'}
                              style={line.startsWith('>') ? { color: 'var(--os-primary)' } : undefined}
                            >
                              {line}
                            </div>
                          ))}
                        </div>
                        {vimMode && (
                          <div className="mt-1 text-[0.6875rem] font-mono text-[var(--os-muted)]">
                            :{vimBuffer}<span className="animate-blink" style={{ color: 'var(--os-primary)' }}>▋</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Help View */}
                    {mode === 'help' && !terminalOutput.length && <PaletteHelpView />}

                    {/* AI Response */}
                    {mode === 'ai' && query.trim() && <PaletteAIResponse query={routeInput(query).cleanedQuery} />}

                    {/* Empty State: Hyprland 10-Workspace Overview + Quick Jumps */}
                    {!query.trim() && !terminalOutput.length && mode !== 'help' && (
                      <div className="px-4 pt-4 pb-2 border-b border-[var(--os-glass-border)]">
                        <div className="flex items-center justify-between px-1 mb-2.5">
                          <span className="text-xs font-semibold text-[var(--os-text)]">Workspaces</span>
                          <span className="text-[0.6875rem] text-[var(--os-muted)]">
                            Click to switch or type <span style={{ color: 'var(--os-primary)' }}>help</span>
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                          {WORKSPACE_TILES.map((tile) => {
                            const Icon = tile.icon;
                            const isCurrent = tile.href
                              ? !activeOverlayApp && pathname === tile.href
                              : activeOverlayApp === tile.app;
                            return (
                              <button
                                key={tile.num}
                                type="button"
                                onClick={() => handleTileClick(tile)}
                                className="group relative flex flex-col justify-between p-2.5 rounded-2xl border text-left transition-all hover:bg-white/[0.07]"
                                style={{
                                  background: isCurrent ? 'var(--os-chip-1)' : 'rgba(255,255,255,0.03)',
                                  borderColor: isCurrent ? 'var(--os-primary)' : 'var(--os-glass-border)',
                                }}
                              >
                                <div className="flex items-center justify-between w-full mb-2">
                                  <span
                                    className="text-[0.625rem] font-bold px-1.5 py-0.5 rounded-md"
                                    style={{
                                      background: isCurrent ? 'var(--os-primary)' : 'rgba(255,255,255,0.06)',
                                      color: isCurrent ? 'var(--os-primary-fg)' : 'var(--os-muted)',
                                    }}
                                  >
                                    {tile.num}
                                  </span>
                                  <Icon
                                    size={14}
                                    style={{ color: isCurrent ? 'var(--os-primary)' : 'var(--os-muted)' }}
                                    className="group-hover:scale-110 transition-transform"
                                  />
                                </div>
                                <div>
                                  <div className="text-xs font-semibold text-[var(--os-text)] leading-tight truncate">
                                    {tile.label}
                                  </div>
                                  <div className="text-[0.625rem] text-[var(--os-muted)] truncate">
                                    {tile.sub}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Search / Command Results */}
                    {mode !== 'help' && mode !== 'ai' && !terminalOutput.length && (
                      <PaletteResults
                        results={displayResults}
                        onSelect={executeResult}
                        emptyQuery={!query.trim()}
                      />
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--os-glass-border)] text-[0.6875rem] text-[var(--os-muted)]">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="flex items-center gap-1"><ArrowUp size={10} /><ArrowDown size={10} /> navigate</span>
                      <span className="flex items-center gap-1"><CornerDownLeft size={10} /> open</span>
                      <span className="hidden sm:inline">&gt; command</span>
                      <span className="hidden sm:inline"># filter</span>
                      <span className="hidden sm:inline">? ask AI</span>
                      <span>esc close</span>
                    </div>
                    <span className="font-medium shrink-0" style={{ color: 'var(--os-primary)' }}>
                      {activePreset.name}
                    </span>
                  </div>
                </div>
              </Command>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
