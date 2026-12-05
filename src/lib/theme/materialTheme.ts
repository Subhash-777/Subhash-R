// src/lib/theme/materialTheme.ts
// Generates Material You dark/light 60/30/10/2 tokens from any seed color or uploaded image

import {
  argbFromHex,
  hexFromArgb,
  Hct,
  SchemeTonalSpot,
  sourceColorFromImage,
  redFromArgb,
  greenFromArgb,
  blueFromArgb,
} from '@material/material-color-utilities';
import {
  ThemeMode,
  ThemePaletteTokens,
  ThemePreset,
  getThemePreset,
  ThemeId,
} from './themeRegistry';

function rgbaFromArgb(argb: number, alpha: number): string {
  const r = redFromArgb(argb);
  const g = greenFromArgb(argb);
  const b = blueFromArgb(argb);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function generateTokensFromSeed(seedHex: string, mode: ThemeMode): ThemePaletteTokens {
  const isDark = mode === 'dark';
  const sourceHct = Hct.fromInt(argbFromHex(seedHex));
  const scheme = new SchemeTonalSpot(sourceHct, isDark, 0.0);

  const baseArgb = scheme.surfaceContainerLowest;
  const baseAltArgb = scheme.surfaceContainerLow;
  const glassArgb = scheme.surfaceContainer;
  const glassStrongArgb = scheme.surfaceContainerHigh;
  const primaryArgb = scheme.primary;
  const primaryFgArgb = scheme.onPrimary;
  const secondaryArgb = scheme.tertiary; // shifted hue for high-contrast 2% highlights
  const tertiaryArgb = scheme.secondary;
  const textArgb = scheme.onSurface;
  const mutedArgb = scheme.onSurfaceVariant;

  return {
    base: hexFromArgb(baseArgb),
    baseAlt: hexFromArgb(baseAltArgb),
    glass: rgbaFromArgb(glassArgb, isDark ? 0.58 : 0.72),
    glassStrong: rgbaFromArgb(glassStrongArgb, isDark ? 0.86 : 0.90),
    glassBorder: isDark ? 'rgba(255, 255, 255, 0.10)' : 'rgba(15, 23, 42, 0.10)',
    primary: hexFromArgb(primaryArgb),
    primaryFg: hexFromArgb(primaryFgArgb),
    secondary: hexFromArgb(secondaryArgb),
    tertiary: hexFromArgb(tertiaryArgb),
    chip1: rgbaFromArgb(primaryArgb, isDark ? 0.16 : 0.12),
    chip1Fg: hexFromArgb(isDark ? scheme.primaryFixedDim : scheme.onPrimaryContainer),
    chip2: rgbaFromArgb(secondaryArgb, isDark ? 0.16 : 0.12),
    chip2Fg: hexFromArgb(isDark ? scheme.tertiaryFixedDim : scheme.onTertiaryContainer),
    chip3: rgbaFromArgb(tertiaryArgb, isDark ? 0.16 : 0.12),
    chip3Fg: hexFromArgb(isDark ? scheme.secondaryFixedDim : scheme.onSecondaryContainer),
    text: hexFromArgb(textArgb),
    muted: hexFromArgb(mutedArgb),
    statusSuccess: isDark ? '#34D399' : '#059669',
  };
}

export async function extractCustomThemeFromImage(imageUrl: string): Promise<{
  seedHex: string;
  dark: ThemePaletteTokens;
  light: ThemePaletteTokens;
}> {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = (e) => reject(e);
    img.src = imageUrl;
  });

  const argb = await sourceColorFromImage(img);
  const seedHex = hexFromArgb(argb);
  return {
    seedHex,
    dark: generateTokensFromSeed(seedHex, 'dark'),
    light: generateTokensFromSeed(seedHex, 'light'),
  };
}

export function resolveThemeTokens(
  themeId: ThemeId,
  mode: ThemeMode,
  customTheme?: { dark: ThemePaletteTokens; light: ThemePaletteTokens; seedHex: string } | null
): {
  tokens: ThemePaletteTokens;
  preset: ThemePreset;
} {
  const preset = getThemePreset(themeId);
  if (themeId === 'custom' && customTheme) {
    return {
      tokens: mode === 'dark' ? customTheme.dark : customTheme.light,
      preset,
    };
  }
  return {
    tokens: mode === 'dark' ? preset.dark : preset.light,
    preset,
  };
}

export function applyThemeTokensToDOM(
  tokens: ThemePaletteTokens,
  mode: ThemeMode,
  preset: ThemePreset,
  customSeedHex?: string | null
) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-theme', mode);
  root.setAttribute('data-os-theme', preset.id);

  const vars: Record<string, string> = {
    '--os-base': tokens.base,
    '--os-base-alt': tokens.baseAlt,
    '--os-glass': tokens.glass,
    '--os-glass-strong': tokens.glassStrong,
    '--os-glass-border': tokens.glassBorder,
    '--os-primary': tokens.primary,
    '--os-primary-fg': tokens.primaryFg,
    '--os-secondary': tokens.secondary,
    '--os-tertiary': tokens.tertiary,
    '--os-chip-1': tokens.chip1,
    '--os-chip-1-fg': tokens.chip1Fg,
    '--os-chip-2': tokens.chip2,
    '--os-chip-2-fg': tokens.chip2Fg,
    '--os-chip-3': tokens.chip3,
    '--os-chip-3-fg': tokens.chip3Fg,
    '--os-text': tokens.text,
    '--os-muted': tokens.muted,
    '--os-success': tokens.statusSuccess,
    '--os-rim-1': customSeedHex || preset.rim1,
    '--os-rim-2': preset.rim2,
    '--os-disc': customSeedHex || preset.discColor,

    // Legacy compatibility tokens for smooth migration
    '--bg-primary': tokens.base,
    '--bg-secondary': tokens.baseAlt,
    '--bg-tertiary': tokens.glassStrong,
    '--bg-overlay': tokens.glassStrong,
    '--accent-primary': tokens.primary,
    '--accent-secondary': tokens.tertiary,
    '--accent-glow': tokens.primary,
    '--accent-dim': tokens.chip1,
    '--text-primary': tokens.text,
    '--text-secondary': tokens.muted,
    '--text-muted': tokens.muted,
    '--border-subtle': tokens.glassBorder,
    '--border-active': tokens.primary,
    '--taskbar-bg': tokens.glass,
    '--name-from': tokens.text,
    '--name-to': tokens.primary,
    '--terminal-prompt': tokens.primary,
    '--terminal-text': tokens.text,
    '--terminal-comment': tokens.muted,
  };

  for (const [k, v] of Object.entries(vars)) {
    root.style.setProperty(k, v);
  }
}
