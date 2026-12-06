'use client';
import Image from 'next/image';
import { useAppStore } from '@/store/app';
import { getThemePreset } from '@/lib/theme/themeRegistry';

export function ProfileOrbit() {
  const activeThemeId = useAppStore((s) => s.activeThemeId);
  const preset = getThemePreset(activeThemeId);

  return (
    <div className="relative flex items-center justify-center w-full h-[320px] sm:h-[430px] lg:h-[31rem] xl:h-[32.5rem] my-2 lg:my-0 select-none">
      {/* Soft Theme-Synced Glow Disc Behind Portrait */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[53%] w-[235px] h-[235px] sm:w-[325px] sm:h-[325px] lg:w-[21.5rem] lg:h-[21.5rem] rounded-full pointer-events-none transition-all duration-500"
        style={{
          background: `radial-gradient(circle, color-mix(in srgb, var(--os-disc) 28%, transparent) 0%, color-mix(in srgb, var(--os-disc) 8%, transparent) 55%, transparent 75%)`,
          border: '1px solid color-mix(in srgb, var(--os-primary) 26%, transparent)',
          boxShadow: '0 0 80px color-mix(in srgb, var(--os-disc) 18%, transparent)',
        }}
      />

      {/* Outlined Display Name Backdrop Behind Shoulders */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[66%] z-0 pointer-events-none whitespace-nowrap font-sans font-extrabold tracking-[0.1em] text-[52px] sm:text-[82px] lg:text-[5.5rem] xl:text-[6.25rem] transition-colors duration-500"
        style={{
          color: 'transparent',
          WebkitTextStroke: '1.25px color-mix(in srgb, var(--os-text) 22%, transparent)',
        }}
      >
        SUBHASH
      </div>

      {/* Dual Rim-Light Aura Tightly Behind Portrait */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[45%] w-[245px] h-[330px] sm:w-[340px] sm:h-[420px] rounded-full blur-3xl opacity-35 pointer-events-none transition-all duration-500"
        style={{
          background: `linear-gradient(90deg, var(--os-rim-1) 0%, transparent 50%, var(--os-rim-2) 100%)`,
        }}
      />

      {/* Portrait Cutout */}
      <div className="relative z-10 flex items-center justify-center pointer-events-none w-[290px] h-[310px] sm:w-[395px] sm:h-[425px] lg:w-[26.5rem] lg:h-[30rem] xl:w-[29.5rem] xl:h-[32rem] translate-y-1 lg:translate-y-2">
        <Image
          src="/images/profile.png"
          alt="Subhash R"
          fill
          priority
          className="object-contain object-bottom scale-[1.06] transition-all duration-500"
          style={{
            filter: `drop-shadow(-6px 0 18px color-mix(in srgb, var(--os-rim-1) 30%, transparent)) drop-shadow(6px 0 18px color-mix(in srgb, var(--os-rim-2) 25%, transparent)) drop-shadow(0 18px 36px rgba(0,0,0,0.55))`,
            maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
          }}
        />
      </div>

      {/* Theme Quote Pill */}
      <div className="absolute -bottom-3 sm:-bottom-6 lg:bottom-2 left-1/2 -translate-x-1/2 z-20 w-max max-w-[90vw]">
        <div className="waybar-pill px-4 py-1.5 rounded-full flex items-center gap-2 text-xs font-medium text-[var(--os-text)]">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: 'var(--os-primary)' }}
          />
          <span>“{preset.quote}”</span>
        </div>
      </div>
    </div>
  );
}
