'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/store/app';
import { getThemePreset } from '@/lib/theme/themeRegistry';

const ROUTE_INDEX: Record<string, number> = {
  '/': 0,
  '/projects': 1,
  '/research': 2,
  '/resume': 3,
  '/contact': 4,
};

export function WallpaperBackdrop() {
  const pathname = usePathname();
  const activeThemeId = useAppStore((s) => s.activeThemeId);
  const themeMode = useAppStore((s) => s.theme);
  const customWallpaper = useAppStore((s) => s.customWallpaper);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const preset = getThemePreset(activeThemeId);
  const idx = ROUTE_INDEX[pathname] ?? 0;
  const panPercent = (idx - 2) * -1.8; // Subtle 0.35x parallax shift across workspaces
  const isLight = themeMode === 'light';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const effect = activeThemeId === 'custom' ? 'motes' : preset.ambientEffect;
    if (effect !== 'rain' && effect !== 'motes') {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = effect === 'rain' ? 65 : 32;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      speed: effect === 'rain' ? 6 + Math.random() * 6 : 0.25 + Math.random() * 0.45,
      len: effect === 'rain' ? 14 + Math.random() * 18 : 1.5 + Math.random() * 2.5,
      alpha: effect === 'rain' ? 0.08 + Math.random() * 0.14 : 0.18 + Math.random() * 0.35,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        if (effect === 'rain') {
          ctx.strokeStyle = isLight
            ? `rgba(15, 23, 42, ${p.alpha * 0.55})`
            : `rgba(226, 232, 240, ${p.alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 4, p.y + p.len);
          ctx.stroke();
          p.x -= 1.5;
          p.y += p.speed;
          if (p.y > canvas.height) {
            p.y = -20;
            p.x = Math.random() * (canvas.width + 100);
          }
        } else {
          ctx.fillStyle = preset.id === 'witchs-eclipse'
            ? `rgba(192, 132, 252, ${p.alpha})`
            : `rgba(255, 255, 255, ${p.alpha * 0.6})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.len, 0, Math.PI * 2);
          ctx.fill();
          p.y -= p.speed;
          p.x += Math.sin(p.y * 0.015) * 0.3;
          if (p.y < -10) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [activeThemeId, preset.ambientEffect, preset.id, isLight]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none transition-colors duration-500"
      style={{ backgroundColor: 'var(--os-base)' }}
    >
      {/* Parallax Wallpaper Art Layer */}
      <div
        className="absolute -inset-8 transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(${panPercent}%, 0, 0) scale(1.04)` }}
      >
        {activeThemeId === 'custom' && customWallpaper?.dataUrl ? (
          <>
            <img
              src={customWallpaper.dataUrl}
              alt=""
              className="w-full h-full object-cover blur-[10px] scale-105 opacity-55"
            />
            <div
              className="absolute inset-0"
              style={{
                background: isLight
                  ? 'linear-gradient(180deg, rgba(248,250,252,0.72), rgba(241,245,249,0.82))'
                  : 'linear-gradient(180deg, rgba(8,10,16,0.55), rgba(8,10,16,0.78))',
              }}
            />
          </>
        ) : (
          <ThemeSvgBackdrop themeId={preset.id} isLight={isLight} />
        )}
      </div>

      {/* Lightweight Rain / Spirit Motes Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* 35mm Cinema Grain Overlay */}
      {preset.ambientEffect === 'grain' && activeThemeId !== 'custom' && (
        <div
          className="absolute inset-0 opacity-[0.045] mix-blend-overlay"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.6) 0.5px, transparent 0.5px)',
            backgroundSize: '3px 3px',
          }}
        />
      )}

      {/* Soft edge vignette for high card legibility */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 50% 45%, transparent 35%, rgba(15, 23, 42, 0.08) 100%)'
            : 'radial-gradient(circle at 50% 45%, transparent 35%, rgba(0, 0, 0, 0.45) 100%)',
        }}
      />
    </div>
  );
}

function ThemeSvgBackdrop({ themeId, isLight }: { themeId: string; isLight: boolean }) {
  const opacity = isLight ? 0.55 : 1;

  if (themeId === 'pitlane-rain') {
    return (
      <svg viewBox="0 0 1600 900" className="w-full h-full object-cover" style={{ opacity }} preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="pr-teal" cx="55%" cy="38%" r="45%">
            <stop offset="0%" stopColor="#00D2BE" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00D2BE" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pr-amber" cx="22%" cy="62%" r="35%">
            <stop offset="0%" stopColor="#F5B400" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F5B400" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#pr-teal)" />
        <rect width="1600" height="900" fill="url(#pr-amber)" />
        {/* Stylized wet track & kerb arcs */}
        <path d="M -100 760 Q 650 560 1700 660" stroke="#00D2BE" strokeOpacity="0.14" strokeWidth="80" fill="none" />
        <path d="M -100 800 Q 680 610 1700 720" stroke="#F5B400" strokeOpacity="0.12" strokeWidth="6" strokeDasharray="36 28" fill="none" />
        <circle cx="1180" cy="240" r="14" fill="#00D2BE" opacity="0.22" />
        <circle cx="1260" cy="220" r="9" fill="#F5B400" opacity="0.22" />
        <circle cx="420" cy="210" r="12" fill="#3E8BFF" opacity="0.18" />
      </svg>
    );
  }

  if (themeId === 'moonlit-web') {
    return (
      <svg viewBox="0 0 1600 900" className="w-full h-full object-cover" style={{ opacity }} preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="mw-glow" cx="50%" cy="42%" r="45%">
            <stop offset="0%" stopColor="#A9C1FF" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#A9C1FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#mw-glow)" />
        {/* Flat rooftop skyline */}
        <path
          d="M0 900 L0 720 L90 720 L90 660 L190 660 L190 740 L270 740 L270 630 L390 630 L390 755 L520 755 L520 780 L1080 780 L1080 725 L1190 725 L1190 640 L1320 640 L1320 710 L1440 710 L1440 665 L1600 665 L1600 900 Z"
          fill={isLight ? '#CBD5E1' : '#050814'}
          opacity="0.85"
        />
        {/* Lit window dots */}
        <rect x="310" y="660" width="12" height="16" rx="2" fill="#FFC46B" opacity="0.35" />
        <rect x="336" y="660" width="12" height="16" rx="2" fill="#FFC46B" opacity="0.2" />
        <rect x="1230" y="670" width="14" height="18" rx="2" fill="#FFC46B" opacity="0.35" />
        <rect x="1260" y="700" width="14" height="18" rx="2" fill="#FF4D5E" opacity="0.28" />
      </svg>
    );
  }

  if (themeId === 'grand-line-dawn') {
    return (
      <svg viewBox="0 0 1600 900" className="w-full h-full object-cover" style={{ opacity }} preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="gl-horizon" cx="50%" cy="62%" r="55%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#FBBF24" stopOpacity="0.10" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#gl-horizon)" />
        {/* Stylized Compass Latitude Arcs */}
        <circle cx="800" cy="430" r="340" stroke="#FBBF24" strokeOpacity="0.09" strokeWidth="1.2" fill="none" />
        <circle cx="800" cy="430" r="480" stroke="#38BDF8" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="8 12" fill="none" />
        {/* Ocean Horizon Line + Stylized Waves */}
        <line x1="0" y1="620" x2="1600" y2="620" stroke="#38BDF8" strokeOpacity="0.25" strokeWidth="1.5" />
        <path d="M0 680 Q 400 660 800 685 T 1600 680" stroke="#38BDF8" strokeOpacity="0.12" strokeWidth="2" fill="none" />
        <path d="M0 740 Q 450 720 900 745 T 1600 735" stroke="#FBBF24" strokeOpacity="0.08" strokeWidth="1.5" fill="none" />
      </svg>
    );
  }

  if (themeId === 'seireitei-ink') {
    return (
      <svg viewBox="0 0 1600 900" className="w-full h-full object-cover" style={{ opacity }} preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="si-moon" cx="50%" cy="42%" r="42%">
            <stop offset="0%" stopColor="#F5F5F4" stopOpacity="0.10" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#si-moon)" />
        {/* Getsuga Crimson Ink Slash */}
        <path d="M 120 770 Q 760 510 1490 210" stroke="#EF4444" strokeOpacity="0.20" strokeWidth="22" strokeLinecap="round" fill="none" />
        <path d="M 140 760 Q 780 505 1470 220" stroke="#EF4444" strokeOpacity="0.50" strokeWidth="2" fill="none" />
        {/* Minimalist Torii Silhouette */}
        <g opacity="0.14" fill={isLight ? '#18181B' : '#F5F5F4'}>
          <rect x="145" y="700" width="120" height="8" rx="3" />
          <rect x="157" y="718" width="96" height="5" rx="2" />
          <rect x="172" y="708" width="8" height="82" />
          <rect x="230" y="708" width="8" height="82" />
        </g>
      </svg>
    );
  }

  if (themeId === 'tactical-hud') {
    return (
      <svg viewBox="0 0 1600 900" className="w-full h-full object-cover" style={{ opacity }} preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="th-glow" cx="50%" cy="45%" r="45%">
            <stop offset="0%" stopColor="#A3E635" stopOpacity="0.14" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#th-glow)" />
        <g stroke="#38BDF8" strokeOpacity="0.08" strokeWidth="1" fill="none">
          <circle cx="800" cy="430" r="260" />
          <circle cx="800" cy="430" r="360" strokeDasharray="6 10" />
          <circle cx="800" cy="430" r="460" stroke="#A3E635" strokeOpacity="0.07" />
        </g>
      </svg>
    );
  }

  if (themeId === '35mm-tungsten') {
    return (
      <svg viewBox="0 0 1600 900" className="w-full h-full object-cover" style={{ opacity }} preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="ct-amber" cx="56%" cy="40%" r="42%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#ct-amber)" />
        {/* Anamorphic Teal Lens Flare Streak */}
        <ellipse cx="800" cy="415" rx="680" ry="3" fill="#2DD4BF" opacity="0.32" />
        <ellipse cx="800" cy="415" rx="460" ry="12" fill="#2DD4BF" opacity="0.08" />
        {/* 2.39:1 Cinema Frame Marks */}
        <g stroke={isLight ? '#1C1917' : '#FAF7F5'} strokeOpacity="0.16" strokeWidth="1.5" fill="none">
          <path d="M 420 175 L 420 155 L 445 155" />
          <path d="M 1180 175 L 1180 155 L 1155 155" />
          <path d="M 420 695 L 420 715 L 445 715" />
          <path d="M 1180 695 L 1180 715 L 1155 715" />
        </g>
      </svg>
    );
  }

  // Witch's Eclipse (Re:Zero)
  return (
    <svg viewBox="0 0 1600 900" className="w-full h-full object-cover" style={{ opacity }} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="we-aura" cx="50%" cy="42%" r="45%">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.22" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#we-aura)" />
      <path
        d="M 0 900 L 0 770 L 80 725 L 160 775 L 250 705 L 340 785 L 460 745 L 580 830 L 1040 830 L 1180 735 L 1320 780 L 1450 710 L 1600 765 L 1600 900 Z"
        fill={isLight ? '#DDD6FE' : '#06030C'}
        opacity="0.88"
      />
    </svg>
  );
}
