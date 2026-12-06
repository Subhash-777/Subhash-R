'use client';
import { useState, useRef } from 'react';
import { Sun, Moon, Upload, Lock, Check, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/app';
import { THEME_PRESETS, ThemeId } from '@/lib/theme/themeRegistry';
import { extractCustomThemeFromImage, resolveThemeTokens } from '@/lib/theme/materialTheme';

export function WallpapersStudio() {
  const {
    activeThemeId,
    setActiveThemeId,
    theme,
    setThemeMode,
    unlockedThemes,
    unlockTheme,
    customWallpaper,
    setCustomWallpaper,
  } = useAppStore();

  const [extracting, setExtracting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const { tokens } = resolveThemeTokens(activeThemeId, theme, customWallpaper);

  const handleImageUpload = async (file: File) => {
    setErrorMsg(null);
    setExtracting(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Could not read file'));
        reader.readAsDataURL(file);
      });

      const extracted = await extractCustomThemeFromImage(dataUrl);
      setCustomWallpaper({
        name: file.name.replace(/\.[^.]+$/, ''),
        dataUrl,
        ...extracted,
      });
      setActiveThemeId('custom');
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to extract Material You palette from image.');
    } finally {
      setExtracting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[var(--os-text)]">Wallpapers &amp; Theme Studio</h2>
          <p className="text-xs text-[var(--os-muted)]">
            Every wallpaper drives the 60 / 30 / 10 / 2 palette, portrait rim lighting, and boot sequence.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Same-Seed Light/Dark Switch */}
          <div className="flex items-center p-1 rounded-full bg-white/5 border border-[var(--os-glass-border)]">
            <button
              onClick={() => setThemeMode('light')}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors"
              style={
                theme === 'light'
                  ? { backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }
                  : { color: 'var(--os-muted)' }
              }
            >
              <Sun size={13} />
              <span>Light</span>
            </button>
            <button
              onClick={() => setThemeMode('dark')}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors"
              style={
                theme === 'dark'
                  ? { backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }
                  : { color: 'var(--os-muted)' }
              }
            >
              <Moon size={13} />
              <span>Dark</span>
            </button>
          </div>

          {/* Upload Custom Image (Material You) */}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleImageUpload(f);
            }}
          />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={extracting}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium border border-dashed border-[var(--os-primary)]/50 bg-white/5 hover:bg-white/10 text-[var(--os-text)] transition-colors"
          >
            <Upload size={13} style={{ color: 'var(--os-primary)' }} />
            <span>{extracting ? 'Extracting seed...' : 'Upload custom image (Material You)'}</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="text-xs px-3 py-2 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400">
          {errorMsg}
        </div>
      )}

      {/* Custom Uploaded Wallpaper Card (if present) */}
      {customWallpaper && (
        <button
          onClick={() => setActiveThemeId('custom')}
          className="flex items-center justify-between p-3 rounded-2xl border transition-all text-left"
          style={{
            background: 'var(--os-glass)',
            borderColor: activeThemeId === 'custom' ? 'var(--os-primary)' : 'var(--os-glass-border)',
          }}
        >
          <div className="flex items-center gap-3">
            <img
              src={customWallpaper.dataUrl}
              alt="Custom wallpaper"
              className="w-16 h-10 rounded-lg object-cover border border-white/10"
            />
            <div>
              <div className="text-sm font-semibold text-[var(--os-text)] flex items-center gap-1.5">
                <Sparkles size={13} style={{ color: 'var(--os-primary)' }} />
                <span>Custom: {customWallpaper.name}</span>
              </div>
              <div className="text-xs text-[var(--os-muted)]">
                Material You Seed: {customWallpaper.seedHex}
              </div>
            </div>
          </div>
          {activeThemeId === 'custom' && (
            <span
              className="text-[0.6875rem] font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
            >
              Active
            </span>
          )}
        </button>
      )}

      {/* 6 Curated Themes + 7th Unlockable Preset */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {THEME_PRESETS.map((preset) => {
          const isUnlocked = !preset.secret || unlockedThemes.includes(preset.id);
          const isActive = activeThemeId === preset.id;
          const previewTokens = theme === 'dark' ? preset.dark : preset.light;

          return (
            <div
              key={preset.id}
              onClick={() => {
                if (!isUnlocked) {
                  // Allow curious visitors to click once to unlock or via satella/rbd
                  unlockTheme(preset.id);
                }
                setActiveThemeId(preset.id as ThemeId);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  if (!isUnlocked) unlockTheme(preset.id);
                  setActiveThemeId(preset.id as ThemeId);
                }
              }}
              className="group relative rounded-2xl p-3.5 border transition-all cursor-pointer flex flex-col gap-3 hover:bg-white/[0.04]"
              style={{
                background: 'var(--os-base-alt)',
                borderColor: isActive ? 'var(--os-primary)' : 'var(--os-glass-border)',
                boxShadow: isActive ? '0 0 0 1px var(--os-primary)' : 'none',
              }}
            >
              {/* Mini Atmospheric Swatch Preview */}
              <div
                className="h-24 rounded-xl relative overflow-hidden border border-white/10 p-2.5 flex flex-col justify-between"
                style={{
                  background: `radial-gradient(circle at 70% 35%, ${previewTokens.primary}38, transparent 60%), radial-gradient(circle at 20% 80%, ${previewTokens.secondary}28, transparent 55%), ${previewTokens.base}`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[0.625rem] font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: previewTokens.glass,
                      color: previewTokens.text,
                      border: `1px solid ${previewTokens.glassBorder}`,
                    }}
                  >
                    {preset.interest}
                  </span>

                  {isActive ? (
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: previewTokens.primary, color: previewTokens.primaryFg }}
                    >
                      <Check size={12} />
                    </span>
                  ) : !isUnlocked ? (
                    <span className="inline-flex items-center gap-1 text-[0.625rem] px-2 py-0.5 rounded-full bg-black/50 text-white/80">
                      <Lock size={10} />
                      <span>Click to unlock</span>
                    </span>
                  ) : null}
                </div>

                <div
                  className="h-5 w-3/4 rounded-md border"
                  style={{
                    background: previewTokens.glass,
                    borderColor: previewTokens.glassBorder,
                  }}
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--os-text)] truncate">{preset.name}</div>
                  <div className="text-[0.6875rem] text-[var(--os-muted)] truncate">{preset.tagline}</div>
                </div>

                {/* 3 Seed Dots */}
                <div className="flex items-center gap-1 shrink-0">
                  <span className="w-3 h-3 rounded-full border border-white/20" style={{ background: previewTokens.primary }} />
                  <span className="w-3 h-3 rounded-full border border-white/20" style={{ background: previewTokens.secondary }} />
                  <span className="w-3 h-3 rounded-full border border-white/20" style={{ background: previewTokens.tertiary }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live 60 / 30 / 10 / 2 Contract Readout */}
      <div className="rounded-2xl p-3 bg-white/5 border border-[var(--os-glass-border)] flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[var(--os-text)]">Active 60 / 30 / 10 / 2 tokens</span>
        <div className="flex items-center gap-2 flex-wrap text-[0.6875rem]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-[var(--os-glass-border)] text-[var(--os-text)]">
            <span className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ background: tokens.base }} />
            60% Base
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-[var(--os-glass-border)] text-[var(--os-text)]">
            <span className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ background: tokens.glass }} />
            30% Glass
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-[var(--os-glass-border)] text-[var(--os-text)]">
            <span className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ background: tokens.primary }} />
            10% Primary
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-[var(--os-glass-border)] text-[var(--os-text)]">
            <span className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ background: tokens.secondary }} />
            2% Secondary
          </span>
        </div>
      </div>
    </div>
  );
}
