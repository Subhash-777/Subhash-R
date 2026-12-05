'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Toast } from '@/lib/search/types';
import type { ActiveEgg } from '@/lib/search/easterEggEngine';
import type { ThemeId, ThemeMode, ThemePaletteTokens } from '@/lib/theme/themeRegistry';

export type OverlayApp = 'shell' | 'telemetry' | 'wallpapers' | 'lab' | 'lock' | 'shutdown' | null;

export interface CustomWallpaperData {
  name: string;
  dataUrl: string;
  seedHex: string;
  dark: ThemePaletteTokens;
  light: ThemePaletteTokens;
}

interface AppStore {
  bootComplete: boolean;
  setBootComplete: (val: boolean) => void;

  // Theme & Wallpaper Engine
  activeThemeId: ThemeId;
  setActiveThemeId: (id: ThemeId) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  unlockedThemes: string[];
  unlockTheme: (id: string) => void;
  customWallpaper: CustomWallpaperData | null;
  setCustomWallpaper: (data: CustomWallpaperData | null) => void;

  // Workspaces & Hidden Apps (1-5 routes, 6-10 utility apps)
  activeOverlayApp: OverlayApp;
  setActiveOverlayApp: (app: OverlayApp) => void;
  workspaceDirection: number;
  setWorkspaceDirection: (dir: number) => void;
  quickThemePickerOpen: boolean;
  setQuickThemePickerOpen: (open: boolean) => void;

  notificationCount: number;
  incrementNotification: () => void;
  notificationsOpen: boolean;
  setNotificationsOpen: (val: boolean) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;

  // Global Audio Player State (synced across Home Widget, App Rail & Center Pill)
  musicPlaying: boolean;
  setMusicPlaying: (val: boolean) => void;
  musicTrackIdx: number;
  setMusicTrackIdx: (idx: number) => void;
  musicMuted: boolean;
  setMusicMuted: (muted: boolean) => void;
  musicProgress: number;
  musicDuration: number;
  setMusicTiming: (progress: number, duration: number) => void;

  // Resume Editor State (persisted)
  isEditModeOpen: boolean;
  selectedRole: string;
  selectedProjectIds: string[];
  customRoleTitle: string;
  activeFilter: string[];
  isPreviewOpen: boolean;
  isExporting: boolean;

  // Resume Actions
  openEditMode: () => void;
  closeEditMode: () => void;
  setSelectedRole: (role: string) => void;
  applySuggestedCombo: (projectIds: [string, string, string]) => void;
  addProject: (projectId: string) => void;
  removeProject: (projectId: string) => void;
  reorderProjects: (fromIndex: number, toIndex: number) => void;
  setCustomRoleTitle: (title: string) => void;
  toggleFilter: (domain: string) => void;
  clearFilters: () => void;
  openPreview: () => void;
  closePreview: () => void;
  setIsExporting: (val: boolean) => void;

  // Command Palette State
  paletteOpen: boolean;
  setPaletteOpen: (val: boolean) => void;

  // Easter Egg State
  activeEgg: ActiveEgg;
  setActiveEgg: (egg: ActiveEgg) => void;

  // Achievement State (persisted)
  achievements: string[];
  unlockAchievement: (id: string) => void;
  hasAchievement: (id: string) => boolean;

  // Toast System
  toasts: Toast[];
  addToast: (toast: Toast) => void;
  removeToast: (id: string) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      bootComplete: false,
      setBootComplete: (val) => set({ bootComplete: val }),

      activeThemeId: 'pitlane-rain',
      setActiveThemeId: (id) => set({ activeThemeId: id }),

      theme: 'dark',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setThemeMode: (mode) => set({ theme: mode }),

      unlockedThemes: [],
      unlockTheme: (id) =>
        set((state) =>
          state.unlockedThemes.includes(id)
            ? state
            : { unlockedThemes: [...state.unlockedThemes, id] }
        ),

      customWallpaper: null,
      setCustomWallpaper: (data) => set({ customWallpaper: data }),

      activeOverlayApp: null,
      setActiveOverlayApp: (app) => set({ activeOverlayApp: app }),
      workspaceDirection: 1,
      setWorkspaceDirection: (dir) => set({ workspaceDirection: dir }),
      quickThemePickerOpen: false,
      setQuickThemePickerOpen: (open) => set({ quickThemePickerOpen: open }),

      notificationCount: 88,
      incrementNotification: () => set((state) => ({ notificationCount: state.notificationCount + 1 })),
      notificationsOpen: false,
      setNotificationsOpen: (val) => set({ notificationsOpen: val }),

      currentPage: '/',
      setCurrentPage: (page) => set({ currentPage: page }),

      musicPlaying: false,
      setMusicPlaying: (val) => set({ musicPlaying: val }),
      musicTrackIdx: 0,
      setMusicTrackIdx: (idx) => set({ musicTrackIdx: idx }),
      musicMuted: false,
      setMusicMuted: (muted) => set({ musicMuted: muted }),
      musicProgress: 0,
      musicDuration: 0,
      setMusicTiming: (musicProgress, musicDuration) => set({ musicProgress, musicDuration }),

      // Resume Editor State
      isEditModeOpen: false,
      selectedRole: 'Full Stack (Current Live)',
      selectedProjectIds: ['medsentry', 'luxudies', 'skylark-bi-agent'],
      customRoleTitle: 'Full Stack Developer · Mobile Systems · AI Agents · Published IEEE Researcher',
      activeFilter: [],
      isPreviewOpen: false,
      isExporting: false,

      // Resume Actions
      openEditMode: () => set({ isEditModeOpen: true }),
      closeEditMode: () => set({ isEditModeOpen: false, isPreviewOpen: false }),
      setSelectedRole: (role) => set({ selectedRole: role }),
      applySuggestedCombo: (projectIds) => set({ selectedProjectIds: [...projectIds] }),
      addProject: (projectId) => set((state) => {
        if (state.selectedProjectIds.length >= 3) return state;
        if (state.selectedProjectIds.includes(projectId)) return state;
        return { selectedProjectIds: [...state.selectedProjectIds, projectId] };
      }),
      removeProject: (projectId) => set((state) => ({
        selectedProjectIds: state.selectedProjectIds.filter(id => id !== projectId),
      })),
      reorderProjects: (fromIndex, toIndex) => set((state) => {
        const next = [...state.selectedProjectIds];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        return { selectedProjectIds: next };
      }),
      setCustomRoleTitle: (title) => set({ customRoleTitle: title }),
      toggleFilter: (domain) => set((state) => {
        const filters = state.activeFilter.includes(domain)
          ? state.activeFilter.filter(d => d !== domain)
          : [...state.activeFilter, domain];
        return { activeFilter: filters };
      }),
      clearFilters: () => set({ activeFilter: [] }),
      openPreview: () => set({ isPreviewOpen: true }),
      closePreview: () => set({ isPreviewOpen: false }),
      setIsExporting: (val) => set({ isExporting: val }),

      // Command Palette
      paletteOpen: false,
      setPaletteOpen: (val) => set({ paletteOpen: val }),

      // Easter Eggs
      activeEgg: null,
      setActiveEgg: (egg) => set((state) => {
        // Automatically unlock Witch's Eclipse when Re:Zero Easter eggs trigger
        if ((egg === 'satella' || egg === 'return-by-death') && !state.unlockedThemes.includes('witchs-eclipse')) {
          return { activeEgg: egg, unlockedThemes: [...state.unlockedThemes, 'witchs-eclipse'] };
        }
        return { activeEgg: egg };
      }),

      // Achievements
      achievements: [],
      unlockAchievement: (id) => set((state) => {
        if (state.achievements.includes(id)) return state;
        return { achievements: [...state.achievements, id] };
      }),
      hasAchievement: () => false,

      // Toasts
      toasts: [],
      addToast: (toast) => set((state) => ({
        toasts: [...state.toasts, toast].slice(-5),
      })),
      removeToast: (id) => set((state) => ({
        toasts: state.toasts.filter(t => t.id !== id),
      })),
    }),
    {
      name: 'subhashos-store',
      version: 3,
      partialize: (state) => ({
        activeThemeId: state.activeThemeId,
        theme: state.theme,
        unlockedThemes: state.unlockedThemes,
        selectedRole: state.selectedRole,
        selectedProjectIds: state.selectedProjectIds,
        customRoleTitle: state.customRoleTitle,
        achievements: state.achievements,
      }),
    }
  )
);
