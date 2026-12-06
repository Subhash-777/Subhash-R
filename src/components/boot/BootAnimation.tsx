'use client';
import { useEffect, useRef, useState } from 'react';
import { useAppStore } from '@/store/app';
import { gsap } from '@/lib/gsap';
import { getThemePreset } from '@/lib/theme/themeRegistry';

export default function BootAnimation() {
  const setBootComplete = useAppStore((s) => s.setBootComplete);
  const activeThemeId = useAppStore((s) => s.activeThemeId);
  const preset = getThemePreset(activeThemeId);

  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeLights, setActiveLights] = useState(0);
  const [countdown, setCountdown] = useState(3);
  const [skipped, setSkipped] = useState(false);

  const finishBoot = () => {
    try {
      sessionStorage.setItem('subhashos_booted', '1');
    } catch {
      // Ignore storage restrictions
    }
    setBootComplete(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        setSkipped(true);
        finishBoot();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!containerRef.current || skipped) return;

    const tl = gsap.timeline({
      onComplete: finishBoot,
    });
    (window as any).masterBootTimeline = tl;

    // F1 start lights or countdown timers synced cleanly inside 3.0s
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (preset.id === 'pitlane-rain') {
      [1, 2, 3, 4, 5].forEach((n, idx) => {
        timers.push(setTimeout(() => setActiveLights(n), 280 + idx * 320));
      });
      timers.push(setTimeout(() => setActiveLights(0), 2150));
    } else if (preset.id === '35mm-tungsten') {
      timers.push(setTimeout(() => setCountdown(2), 700));
      timers.push(setTimeout(() => setCountdown(1), 1400));
    }

    tl.to(progressRef.current, {
      width: '100%',
      duration: 2.4,
      ease: 'power2.inOut',
    }).to(containerRef.current, {
      opacity: 0,
      scale: 1.02,
      duration: 0.45,
      ease: 'power2.out',
    });

    return () => {
      timers.forEach(clearTimeout);
      tl.kill();
    };
  }, [preset.id, skipped]);

  return (
    <div
      ref={containerRef}
      onClick={finishBoot}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 select-none cursor-pointer"
      style={{ backgroundColor: 'var(--os-base)' }}
    >
      <div className="max-w-md w-full flex flex-col items-center text-center gap-6">
        {/* Theme-Specific Hero Sequence */}
        {preset.id === 'pitlane-rain' && (
          <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-white/10 bg-black/50">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-5 h-5 rounded-full transition-all duration-150"
                style={{
                  backgroundColor: activeLights >= i ? '#EF4444' : 'rgba(255,255,255,0.1)',
                  boxShadow: activeLights >= i ? '0 0 18px #EF4444' : 'none',
                }}
              />
            ))}
          </div>
        )}

        {preset.id === 'moonlit-web' && (
          <svg width="88" height="88" viewBox="0 0 88 88" className="drop-shadow-lg">
            <circle cx="44" cy="44" r="34" fill="var(--os-primary)" opacity="0.22" />
            <path d="M52 16 A28 28 0 1 0 72 56 A22 22 0 1 1 52 16 Z" fill="var(--os-primary)" />
            <line x1="44" y1="0" x2="44" y2="88" stroke="var(--os-secondary)" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        )}

        {preset.id === 'grand-line-dawn' && (
          <div className="w-20 h-20 rounded-full border-2 border-[var(--os-primary)] flex items-center justify-center relative">
            <div className="w-1 h-12 rounded-full bg-gradient-to-b from-[var(--os-secondary)] to-[var(--os-tertiary)] animate-spin" style={{ animationDuration: '1.6s' }} />
          </div>
        )}

        {preset.id === 'seireitei-ink' && (
          <div className="w-24 h-1 rounded-full bg-[var(--os-secondary)] shadow-[0_0_24px_var(--os-secondary)] animate-pulse" />
        )}

        {preset.id === 'tactical-hud' && (
          <div className="w-20 h-20 rounded-full border border-[var(--os-primary)]/40 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-2 border-[var(--os-primary)] animate-ping" />
          </div>
        )}

        {preset.id === '35mm-tungsten' && (
          <div className="w-20 h-20 rounded-full border-2 border-[var(--os-primary)] flex items-center justify-center text-3xl font-bold text-[var(--os-primary)]">
            {countdown}
          </div>
        )}

        {preset.id === 'witchs-eclipse' && (
          <div className="w-20 h-20 rounded-full border-2 border-[var(--os-secondary)] shadow-[0_0_32px_var(--os-secondary)] flex items-center justify-center text-xs font-semibold text-[var(--os-primary)]">
            வணக்கம்
          </div>
        )}

        <div className="space-y-1.5">
          <div className="text-xl font-bold tracking-tight text-[var(--os-text)]">
            SubhashOS
          </div>
          <div className="text-xs text-[var(--os-muted)] font-tamil">
            வணக்கம் · {preset.bootLabel}
          </div>
        </div>

        {/* Crisp Progress Bar */}
        <div className="w-56 h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            ref={progressRef}
            className="h-full rounded-full"
            style={{ width: '0%', backgroundColor: 'var(--os-primary)' }}
          />
        </div>

        <button
          type="button"
          onClick={finishBoot}
          className="text-[0.6875rem] text-[var(--os-muted)] hover:text-[var(--os-text)] transition-colors"
        >
          Click anywhere or press Esc to skip
        </button>
      </div>
    </div>
  );
}
