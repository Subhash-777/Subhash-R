'use client';
// src/components/search/effects/ScreensaverOverlay.tsx
// Theme-reactive ambient standby & idle lock screensaver

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/app';
import { ThemeId } from '@/lib/theme/themeRegistry';
import { resolveThemeTokens } from '@/lib/theme/materialTheme';

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  tone: 'primary' | 'tertiary' | 'text';
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  tone: 'primary' | 'secondary' | 'tertiary';
}

function drawRoundedPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function ScreensaverOverlay() {
  const {
    activeThemeId,
    theme,
    customWallpaper,
    setActiveEgg,
    unlockAchievement,
    addToast,
  } = useAppStore();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const mountedAtRef = useRef<number>(Date.now());
  const containerRef = useRef<HTMLDivElement>(null);

  const [now, setNow] = useState<Date>(() => new Date());

  const { tokens, preset } = useMemo(
    () => resolveThemeTokens(activeThemeId, theme, customWallpaper),
    [activeThemeId, theme, customWallpaper]
  );

  const themeTitle = activeThemeId === 'custom'
    ? (customWallpaper?.name || 'Custom Wallpaper')
    : preset.name;

  useEffect(() => {
    mountedAtRef.current = Date.now();
    containerRef.current?.focus();

    unlockAchievement('screensaver');
    addToast({
      id: `toast-${Date.now()}`,
      type: 'achievement',
      title: 'Idle Champion',
      message: `${themeTitle} standby mode active`,
      icon: '🌙',
    });

    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, [unlockAchievement, addToast, themeTitle]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Theme-specific seeded state
    const rainDrops: RainDrop[] = Array.from({ length: 85 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 16 + Math.random() * 28,
      speed: 5 + Math.random() * 7,
      alpha: 0.14 + Math.random() * 0.32,
      tone: Math.random() > 0.3 ? 'primary' : 'tertiary',
    }));

    const ripples: Ripple[] = Array.from({ length: 8 }, (_, idx) => ({
      x: (width * (idx + 0.5)) / 8 + (Math.random() - 0.5) * 80,
      y: height * (0.72 + Math.random() * 0.22),
      r: Math.random() * 35,
      maxR: 35 + Math.random() * 40,
      alpha: 0.25,
    }));

    const particles: FloatingParticle[] = Array.from({ length: 54 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: activeThemeId === 'seireitei-ink' || activeThemeId === 'witchs-eclipse'
        ? -(0.35 + Math.random() * 0.85)
        : (Math.random() - 0.5) * 0.4,
      size: 1.5 + Math.random() * 3.5,
      phase: Math.random() * Math.PI * 2 + i * 0.2,
      tone: i % 5 === 0 ? 'secondary' : i % 2 === 0 ? 'primary' : 'tertiary',
    }));

    // Floating standby signature pill state (bounded properly on resize)
    const pillW = 216;
    const pillH = 38;
    const floater = {
      x: Math.max(40, width * 0.18),
      y: Math.max(40, height * 0.2),
      dx: 1.15,
      dy: 0.85,
      toneIdx: 0,
    };

    const toneCycle = [tokens.primary, tokens.secondary, tokens.tertiary];
    let frame = 0;

    const getToneColor = (tone: 'primary' | 'secondary' | 'tertiary' | 'text') => {
      if (tone === 'primary') return tokens.primary;
      if (tone === 'secondary') return tokens.secondary;
      if (tone === 'tertiary') return tokens.tertiary;
      return tokens.text;
    };

    const drawBackdropGlow = (cx: number, cy: number, radius: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const renderThemeScene = (t: number, modeId: ThemeId) => {
      // Base atmospheric fill
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, tokens.base);
      bgGrad.addColorStop(1, tokens.baseAlt);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      if (modeId === 'custom' && customWallpaper?.dataUrl) {
        drawBackdropGlow(width * 0.28, height * 0.35, width * 0.32, tokens.primary, 0.18);
        drawBackdropGlow(width * 0.72, height * 0.65, width * 0.28, tokens.tertiary, 0.16);
      }

      if (modeId === 'pitlane-rain') {
        // Wet asphalt horizon glow + Petronas telemetry wave + rain + puddle ripples
        drawBackdropGlow(width * 0.5, height * 0.85, width * 0.55, tokens.primary, 0.14);
        drawBackdropGlow(width * 0.82, height * 0.24, width * 0.24, tokens.tertiary, 0.1);

        // Telemetry racing line across middle horizon
        ctx.save();
        ctx.strokeStyle = tokens.primary;
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = 0.26;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 12) {
          const y =
            height * 0.68 +
            Math.sin(x * 0.006 + t * 1.4) * 18 +
            Math.cos(x * 0.014 - t * 0.9) * 7;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();

        // Rain streaks
        ctx.save();
        ctx.lineWidth = 1.1;
        for (const drop of rainDrops) {
          ctx.strokeStyle = getToneColor(drop.tone);
          ctx.globalAlpha = drop.alpha;
          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x - drop.len * 0.24, drop.y + drop.len);
          ctx.stroke();

          drop.x -= drop.speed * 0.24;
          drop.y += drop.speed;
          if (drop.y > height + 30 || drop.x < -30) {
            drop.y = -30 - Math.random() * 80;
            drop.x = Math.random() * (width + 120);
          }
        }
        ctx.restore();

        // Puddle ripples on wet track floor
        ctx.save();
        for (const rp of ripples) {
          ctx.strokeStyle = tokens.primary;
          ctx.globalAlpha = Math.max(0, rp.alpha * (1 - rp.r / rp.maxR));
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.28, 0, 0, Math.PI * 2);
          ctx.stroke();
          rp.r += 0.38;
          if (rp.r >= rp.maxR) {
            rp.r = 2;
            rp.x = Math.random() * width;
            rp.y = height * (0.7 + Math.random() * 0.25);
          }
        }
        ctx.restore();
      } else if (modeId === 'moonlit-web') {
        // Moon halo + breathing geometric spiderweb filaments
        const mx = width * 0.5;
        const my = height * 0.44;
        drawBackdropGlow(mx, my, Math.min(width, height) * 0.42, tokens.primary, 0.2);

        ctx.save();
        ctx.translate(mx, my);
        const spokes = 12;
        const rings = 5;
        const maxRadius = Math.max(width, height) * 0.56;

        ctx.strokeStyle = tokens.primary;
        ctx.lineWidth = 0.9;
        for (let s = 0; s < spokes; s++) {
          const angle = (s / spokes) * Math.PI * 2 + Math.sin(t * 0.15) * 0.03;
          ctx.globalAlpha = 0.14;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(angle) * maxRadius, Math.sin(angle) * maxRadius);
          ctx.stroke();
        }

        for (let r = 1; r <= rings; r++) {
          const baseR = (r / rings) * maxRadius * 0.72;
          ctx.globalAlpha = 0.08 + r * 0.025;
          ctx.beginPath();
          for (let s = 0; s <= spokes; s++) {
            const angle = (s / spokes) * Math.PI * 2 + Math.sin(t * 0.15) * 0.03;
            const sway = Math.sin(t * 0.8 + r + s) * 3;
            const px = Math.cos(angle) * (baseR + sway);
            const py = Math.sin(angle) * (baseR + sway);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }

        // Orbiting silk spark along middle ring
        const sparkAngle = t * 0.45;
        const sparkR = (3 / rings) * maxRadius * 0.72;
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = tokens.secondary;
        ctx.beginPath();
        ctx.arc(Math.cos(sparkAngle) * sparkR, Math.sin(sparkAngle) * sparkR, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (modeId === 'grand-line-dawn') {
        // Golden sea horizon + 3 drifting ocean wave bands + rotating compass ring
        drawBackdropGlow(width * 0.5, height * 0.36, width * 0.38, tokens.primary, 0.22);
        drawBackdropGlow(width * 0.5, height * 0.76, width * 0.46, tokens.tertiary, 0.16);

        const waveColors = [tokens.tertiary, tokens.primary, tokens.secondary];
        waveColors.forEach((col, idx) => {
          ctx.save();
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.6;
          ctx.globalAlpha = 0.24 - idx * 0.04;
          ctx.beginPath();
          for (let x = 0; x <= width; x += 14) {
            const y =
              height * (0.66 + idx * 0.07) +
              Math.sin(x * 0.005 + t * (0.9 + idx * 0.25) + idx) * (16 + idx * 5);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.restore();
        });

        // Subtle rotating log-pose compass ring
        ctx.save();
        ctx.translate(width * 0.5, height * 0.45);
        ctx.rotate(t * 0.12);
        ctx.strokeStyle = tokens.primary;
        ctx.globalAlpha = 0.16;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(width, height) * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (modeId === 'seireitei-ink') {
        // Ink twilight slash arcs + rising reiatsu particles
        drawBackdropGlow(width * 0.5, height * 0.45, width * 0.35, tokens.primary, 0.14);

        // Sweeping katana ink curve
        ctx.save();
        ctx.strokeStyle = tokens.primary;
        ctx.lineWidth = 2.2;
        ctx.globalAlpha = 0.22 + Math.sin(t * 0.7) * 0.08;
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.52, Math.min(width, height) * 0.29, -0.75 + Math.sin(t * 0.3) * 0.2, 0.95);
        ctx.stroke();

        ctx.strokeStyle = tokens.secondary;
        ctx.lineWidth = 1.2;
        ctx.globalAlpha = 0.18;
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.52, Math.min(width, height) * 0.33, 2.1, 3.6 + Math.cos(t * 0.3) * 0.2);
        ctx.stroke();
        ctx.restore();
      } else if (modeId === 'tactical-hud') {
        // Tactical radar sweep + precision grid & crosshair lock
        ctx.save();
        ctx.strokeStyle = tokens.glassBorder;
        ctx.lineWidth = 0.6;
        ctx.globalAlpha = 0.35;
        const step = 64;
        for (let x = 0; x < width; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
        ctx.restore();

        const cx = width * 0.5;
        const cy = height * 0.46;
        const radarR = Math.min(width, height) * 0.26;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = tokens.tertiary;
        ctx.globalAlpha = 0.2;
        ctx.lineWidth = 1;
        [0.45, 0.75, 1].forEach((mult) => {
          ctx.beginPath();
          ctx.arc(0, 0, radarR * mult, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Rotating sweep wedge
        ctx.rotate(t * 0.75);
        const sweepGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, radarR);
        sweepGrad.addColorStop(0, 'transparent');
        sweepGrad.addColorStop(1, tokens.primary);
        ctx.fillStyle = sweepGrad;
        ctx.globalAlpha = 0.16;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radarR, 0, 0.65);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else if (modeId === '35mm-tungsten') {
        // Projector beam sweeping across warm tungsten bokeh orbs + cinema letterbox bars
        const beamAngle = Math.sin(t * 0.35) * 0.12;
        ctx.save();
        ctx.translate(width * 0.08, height * 0.25);
        ctx.rotate(beamAngle);
        const beamGrad = ctx.createLinearGradient(0, 0, width * 0.85, 0);
        beamGrad.addColorStop(0, tokens.primary);
        beamGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = beamGrad;
        ctx.globalAlpha = 0.12;
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(width * 0.9, -height * 0.28);
        ctx.lineTo(width * 0.9, height * 0.36);
        ctx.lineTo(0, 14);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Letterbox bars
        ctx.save();
        ctx.fillStyle = theme === 'dark' ? 'rgba(0,0,0,0.45)' : 'rgba(28,25,23,0.12)';
        const barH = Math.max(24, height * 0.055);
        ctx.fillRect(0, 0, width, barH);
        ctx.fillRect(0, height - barH, width, barH);
        ctx.restore();
      } else if (modeId === 'witchs-eclipse') {
        // Lunar eclipse ring + rotating clockwork circles
        const cx = width * 0.5;
        const cy = height * 0.44;
        const moonR = Math.min(width, height) * 0.18;
        drawBackdropGlow(cx, cy, moonR * 2.1, tokens.primary, 0.24);
        drawBackdropGlow(cx, cy, moonR * 1.4, tokens.secondary, 0.16);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = tokens.primary;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.arc(0, 0, moonR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.rotate(-t * 0.2);
        ctx.setLineDash([6, 10]);
        ctx.strokeStyle = tokens.secondary;
        ctx.lineWidth = 1.2;
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.arc(0, 0, moonR * 1.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Ambient drifting particles across non-rain themes (or subtle embers)
      if (modeId !== 'pitlane-rain') {
        ctx.save();
        for (const p of particles) {
          p.x += p.vx + Math.sin(t * 0.8 + p.phase) * 0.16;
          p.y += p.vy;
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;

          const col = getToneColor(p.tone);
          ctx.fillStyle = col;
          ctx.globalAlpha = modeId === '35mm-tungsten' ? 0.12 : 0.32;
          ctx.beginPath();
          ctx.arc(p.x, p.y, modeId === '35mm-tungsten' ? p.size * 4 : p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Smooth drifting DVD-homage standby telemetry capsule
      const pillText = `SubhashOS · ${themeTitle}`;
      ctx.font = '600 12px "Gabarito", system-ui, sans-serif';
      const dynamicPillW = Math.min(width - 40, Math.max(pillW, ctx.measureText(pillText).width + 44));

      floater.x += floater.dx;
      floater.y += floater.dy;

      const margin = 18;
      if (floater.x <= margin) {
        floater.x = margin;
        floater.dx = Math.abs(floater.dx);
        floater.toneIdx = (floater.toneIdx + 1) % toneCycle.length;
      } else if (floater.x + dynamicPillW >= width - margin) {
        floater.x = Math.max(margin, width - margin - dynamicPillW);
        floater.dx = -Math.abs(floater.dx);
        floater.toneIdx = (floater.toneIdx + 1) % toneCycle.length;
      }

      if (floater.y <= margin) {
        floater.y = margin;
        floater.dy = Math.abs(floater.dy);
        floater.toneIdx = (floater.toneIdx + 1) % toneCycle.length;
      } else if (floater.y + pillH >= height - margin) {
        floater.y = Math.max(margin, height - margin - pillH);
        floater.dy = -Math.abs(floater.dy);
        floater.toneIdx = (floater.toneIdx + 1) % toneCycle.length;
      }

      const activeAccent = toneCycle[floater.toneIdx];
      ctx.save();
      drawRoundedPill(ctx, floater.x, floater.y, dynamicPillW, pillH, 19);
      ctx.fillStyle = tokens.glass;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = tokens.glassBorder;
      ctx.stroke();

      // Status dot
      ctx.fillStyle = activeAccent;
      ctx.beginPath();
      ctx.arc(floater.x + 18, floater.y + pillH / 2, 4, 0, Math.PI * 2);
      ctx.fill();

      // Pill text
      ctx.font = '600 12px "Gabarito", system-ui, sans-serif';
      ctx.fillStyle = tokens.text;
      ctx.textBaseline = 'middle';
      ctx.fillText(pillText, floater.x + 30, floater.y + pillH / 2);
      ctx.restore();
    };

    const animate = () => {
      frame += 1;
      const t = frame * 0.016;
      renderThemeScene(t, activeThemeId);
      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [activeThemeId, theme, customWallpaper, tokens, themeTitle]);

  const dismiss = useCallback(() => {
    // Prevent accidental immediate dismiss on the same tick as trigger
    if (Date.now() - mountedAtRef.current < 350) return;
    setActiveEgg(null);
  }, [setActiveEgg]);

  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
  });

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[9980] cursor-pointer select-none outline-none"
      onClick={dismiss}
      onMouseMove={dismiss}
      onKeyDown={dismiss}
      tabIndex={0}
      aria-label="SubhashOS idle screensaver — click or press any key to wake"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Center Minimalist Standby Clock */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4 text-center">
        <div
          className="px-8 py-6 rounded-3xl border backdrop-blur-xl"
          style={{
            background: tokens.glass,
            borderColor: tokens.glassBorder,
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.35)',
          }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: tokens.primary }}
            />
            <span className="text-xs font-medium" style={{ color: tokens.primary }}>
              {themeTitle} · {preset.waybarCenterLabel}
            </span>
          </div>

          <div
            className="text-6xl sm:text-7xl font-bold tracking-tight leading-none tabular-nums"
            style={{ color: tokens.text }}
          >
            {timeStr}
          </div>

          <div className="text-sm font-medium mt-2" style={{ color: tokens.muted }}>
            {dateStr}
          </div>

          <div
            className="mt-4 pt-3 border-t text-xs max-w-xs mx-auto"
            style={{ borderColor: tokens.glassBorder, color: tokens.muted }}
          >
            &ldquo;{preset.quote}&rdquo;
          </div>
        </div>
      </div>

      {/* Bottom Wake Cue */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center pointer-events-none px-4">
        <div
          className="px-4 py-1.5 rounded-full border backdrop-blur-md text-[0.6875rem] font-medium"
          style={{
            background: tokens.glass,
            borderColor: tokens.glassBorder,
            color: tokens.muted,
          }}
        >
          Move cursor or press any key to resume
        </div>
      </div>
    </motion.div>
  );
}
