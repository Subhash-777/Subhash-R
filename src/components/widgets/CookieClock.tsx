'use client';
import { useRef, useEffect } from 'react';
import { useLiveClock } from '@/hooks/useLiveClock';
import { useAppStore } from '@/store/app';
import { getThemePreset } from '@/lib/theme/themeRegistry';

const SCALLOPED_PATH = (() => {
  const cx = 100;
  const cy = 100;
  const rBase = 87;
  const amplitude = 4.5;
  const teeth = 20;
  let d = '';
  const steps = 160;
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const radius = rBase + Math.sin(angle * teeth) * amplitude;
    const x = cx + radius * Math.cos(angle - Math.PI / 2);
    const y = cy + radius * Math.sin(angle - Math.PI / 2);
    d += i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`;
  }
  return `${d} Z`;
})();

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startAngle));
  const y1 = cy + r * Math.sin(toRad(startAngle));
  const x2 = cx + r * Math.cos(toRad(endAngle));
  const y2 = cy + r * Math.sin(toRad(endAngle));
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

export function CookieClock() {
  const { hours, minutes, seconds, ampm, date, month, hourDeg, minuteDeg, secondDeg } = useLiveClock();
  const activeThemeId = useAppStore((s) => s.activeThemeId);
  const preset = getThemePreset(activeThemeId);

  const frontRingRef = useRef<SVGPathElement>(null);
  const orbitGlowRef = useRef<SVGCircleElement>(null);
  const rotationRef = useRef(0);
  const orbitAngleRef = useRef(secondDeg);
  const animRef = useRef<number>();

  const secondsArc = seconds === 0 ? '' : describeArc(100, 100, 74, 0, secondDeg);

  useEffect(() => {
    let lastTime = performance.now();
    const animate = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;
      rotationRef.current = (rotationRef.current + (delta / 1000) * 3.5) % 360;
      if (frontRingRef.current) {
        frontRingRef.current.style.transform = `rotate(${rotationRef.current}deg)`;
        frontRingRef.current.style.transformOrigin = '100px 100px';
      }
      orbitAngleRef.current = (orbitAngleRef.current + (delta / 1000) * 6) % 360;
      const rad = ((orbitAngleRef.current - 90) * Math.PI) / 180;
      if (orbitGlowRef.current) {
        orbitGlowRef.current.setAttribute('cx', String(100 + 74 * Math.cos(rad)));
        orbitGlowRef.current.setAttribute('cy', String(100 + 74 * Math.sin(rad)));
      }
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className="glass-card p-4 w-full flex flex-col items-center gap-3 select-none">
      <div className="flex items-center justify-center gap-5 w-full">
        {/* Scalloped Analog + Digital Clock */}
        <div className="relative w-36 h-36 shrink-0">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path
              ref={frontRingRef}
              d={SCALLOPED_PATH}
              fill="rgba(255,255,255,0.06)"
              stroke="var(--os-glass-border)"
              strokeWidth="2"
            />
            <circle cx="100" cy="100" r="76" fill="var(--os-base-alt)" opacity="0.65" />
            <circle cx="100" cy="100" r="74" fill="none" stroke="var(--os-glass-border)" strokeWidth="2" />
            {seconds > 0 && (
              <path
                d={secondsArc}
                fill="none"
                stroke="var(--os-primary)"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.85"
              />
            )}
            <circle ref={orbitGlowRef} cx="100" cy="26" r="4" fill="var(--os-primary)" />

            {/* Hour ticks */}
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1="100"
                y1="24"
                x2="100"
                y2={i % 3 === 0 ? '33' : '29'}
                stroke="var(--os-muted)"
                strokeOpacity={i % 3 === 0 ? 0.8 : 0.4}
                strokeWidth={i % 3 === 0 ? '2' : '1.2'}
                strokeLinecap="round"
                transform={`rotate(${(i / 12) * 360} 100 100)`}
              />
            ))}

            {/* Hands */}
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="52"
              stroke="var(--os-text)"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.85"
              transform={`rotate(${hourDeg} 100 100)`}
            />
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="34"
              stroke="var(--os-primary)"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${minuteDeg} 100 100)`}
            />
            <circle cx="100" cy="100" r="6" fill="var(--os-primary)" />
          </svg>

          {/* Subtle digital center readout */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-sm font-bold text-[var(--os-text)] tracking-tight -mt-8">
              {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}
            </span>
            <span className="text-[9px] font-semibold mt-9" style={{ color: 'var(--os-primary)' }}>
              {ampm}
            </span>
          </div>
        </div>

        {/* Two Date Bubbles matching real Hyprland desktop */}
        <div className="flex flex-col items-center gap-2.5">
          <div
            className="w-12 h-12 rounded-full flex flex-col items-center justify-center shadow-md"
            style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
          >
            <span className="text-base font-bold leading-none">{date}</span>
            <span className="text-[8px] font-semibold opacity-80">Day</span>
          </div>
          <div className="w-12 h-12 rounded-full flex flex-col items-center justify-center bg-white/10 border border-[var(--os-glass-border)] text-[var(--os-text)]">
            <span className="text-sm font-bold leading-none">{String(month).slice(0, 3)}</span>
            <span className="text-[8px] text-[var(--os-muted)]">Month</span>
          </div>
        </div>
      </div>

      {/* Quote Pill */}
      <div className="w-full py-1.5 px-3 rounded-full bg-white/5 border border-[var(--os-glass-border)] text-center text-[11px] text-[var(--os-muted)] truncate">
        <span className="font-semibold" style={{ color: 'var(--os-secondary)' }}>99</span>{' '}
        {preset.quote}
      </div>
    </div>
  );
}
