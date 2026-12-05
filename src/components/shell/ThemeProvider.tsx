'use client';
import { useEffect } from 'react';
import { useAppStore } from '@/store/app';
import { resolveThemeTokens, applyThemeTokensToDOM } from '@/lib/theme/materialTheme';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const activeThemeId = useAppStore((s) => s.activeThemeId);
  const theme = useAppStore((s) => s.theme);
  const customWallpaper = useAppStore((s) => s.customWallpaper);

  useEffect(() => {
    const { tokens, preset } = resolveThemeTokens(activeThemeId, theme, customWallpaper);
    applyThemeTokensToDOM(tokens, theme, preset, activeThemeId === 'custom' ? customWallpaper?.seedHex : null);
  }, [activeThemeId, theme, customWallpaper]);

  return <>{children}</>;
}
