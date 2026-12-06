'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Power, RotateCcw, Mail, Terminal, Eye, Lock, Activity } from 'lucide-react';
import { useAppStore } from '@/store/app';
import { WallpapersStudio } from './WallpapersStudio';
import { EDUCATION, PERSONAL_INFO } from '@/data/resume';
import { PROJECTS } from '@/data/projects';
import { PAPERS } from '@/data/research';
import { THEME_PRESETS, ThemeId } from '@/lib/theme/themeRegistry';

export function WorkspaceOverlayManager() {
  const { activeOverlayApp, setActiveOverlayApp } = useAppStore();

  useEffect(() => {
    if (!activeOverlayApp) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveOverlayApp(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeOverlayApp, setActiveOverlayApp]);

  return (
    <AnimatePresence>
      {activeOverlayApp === 'shutdown' ? (
        <ShutdownOutro key="shutdown" onReboot={() => setActiveOverlayApp(null)} />
      ) : activeOverlayApp ? (
        <motion.div
          key="workspace-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-md"
          onClick={() => setActiveOverlayApp(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[85vh] rounded-3xl overflow-hidden flex flex-col border shadow-2xl"
            style={{
              background: 'var(--os-glass-strong)',
              backdropFilter: 'blur(30px)',
              borderColor: 'var(--os-glass-border)',
            }}
          >
            {/* Window Title Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--os-glass-border)] shrink-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--os-text)]">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--os-primary)' }} />
                <span>
                  {activeOverlayApp === 'wallpapers' && 'Workspace 8 · Wallpapers & Theme Studio'}
                  {activeOverlayApp === 'shell' && 'Workspace 6 · Interactive Shell (zsh)'}
                  {activeOverlayApp === 'telemetry' && 'Workspace 7 · Now & System Telemetry'}
                  {activeOverlayApp === 'lab' && 'Workspace 9 · Vision & AI Lab'}
                  {activeOverlayApp === 'lock' && 'Workspace 10 · Hyprlock & Easter Egg Vault'}
                </span>
              </div>
              <button
                onClick={() => setActiveOverlayApp(null)}
                aria-label="Close Workspace App"
                className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--os-muted)] hover:text-[var(--os-text)] hover:bg-white/10 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1">
              {activeOverlayApp === 'wallpapers' && <WallpapersStudio />}
              {activeOverlayApp === 'shell' && <ShellWorkspace />}
              {activeOverlayApp === 'telemetry' && <TelemetryWorkspace />}
              {activeOverlayApp === 'lab' && <VisionLabWorkspace />}
              {activeOverlayApp === 'lock' && <LockVaultWorkspace />}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ShellWorkspace() {
  const { setActiveThemeId, setActiveOverlayApp } = useAppStore();
  const router = useRouter();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([
    'SubhashOS v2.0 (Wayland / Hyprland Web Compositor)',
    'Type "help" for commands: neofetch, projects, papers, theme <id>, goto <page>, clear',
  ]);

  const runCmd = (raw: string) => {
    const cmd = raw.trim();
    const lower = cmd.toLowerCase();
    if (!cmd) return;

    if (lower === 'clear') {
      setHistory([]);
      return;
    }
    if (lower === 'help') {
      setHistory((h) => [
        ...h,
        `$ ${cmd}`,
        'Available: neofetch, projects, papers, theme <id>, goto <home|projects|research|resume|contact>, clear',
        `Themes: ${THEME_PRESETS.map((t) => t.id).join(', ')}`,
      ]);
      return;
    }
    if (lower === 'neofetch') {
      setHistory((h) => [
        ...h,
        `$ ${cmd}`,
        `User     : ${PERSONAL_INFO.name} (${PERSONAL_INFO.location})`,
        `Education: ${EDUCATION[0].degree} · CGPA ${EDUCATION[0].gpa}`,
        `Papers   : ${PAPERS.length} IEEE Publications (Best Research Paper Award)`,
        `Repos    : 26 analyzed · Active trio: MedSentry, LUXUDIES, Skylark BI`,
      ]);
      return;
    }
    if (lower === 'projects') {
      setHistory((h) => [
        ...h,
        `$ ${cmd}`,
        ...PROJECTS.slice(0, 6).map((p) => `  • ${p.name} [${p.language}] — ${p.type}`),
      ]);
      return;
    }
    if (lower === 'papers') {
      setHistory((h) => [
        ...h,
        `$ ${cmd}`,
        ...PAPERS.map((p) => `  • ${p.title} (${p.conference})`),
      ]);
      return;
    }
    if (lower.startsWith('theme ')) {
      const target = lower.replace('theme ', '').trim();
      const found = THEME_PRESETS.find((t) => t.id === target || t.name.toLowerCase().includes(target));
      if (found) {
        setActiveThemeId(found.id as ThemeId);
        setHistory((h) => [...h, `$ ${cmd}`, `Switched active wallpaper theme to ${found.name}.`]);
      } else {
        setHistory((h) => [...h, `$ ${cmd}`, `Theme not found: ${target}`]);
      }
      return;
    }
    if (lower.startsWith('goto ')) {
      const route = lower.replace('goto ', '').trim();
      const map: Record<string, string> = {
        home: '/',
        projects: '/projects',
        research: '/research',
        resume: '/resume',
        contact: '/contact',
      };
      if (map[route]) {
        setActiveOverlayApp(null);
        router.push(map[route]);
        return;
      }
    }
    setHistory((h) => [...h, `$ ${cmd}`, `zsh: command not found: ${cmd}`]);
  };

  return (
    <div className="terminal-window rounded-2xl p-4 font-mono text-xs text-slate-200 flex flex-col gap-2 min-h-[340px]">
      <div className="flex items-center gap-2 text-[var(--os-success)] font-semibold pb-2 border-b border-white/10">
        <Terminal size={14} />
        <span>subhash@hyprland ~ zsh</span>
      </div>
      <div className="flex-1 space-y-1 overflow-y-auto max-h-[260px]">
        {history.map((line, i) => (
          <div key={i} className={line.startsWith('$') ? 'text-[var(--os-primary)] font-semibold pt-1' : 'text-slate-300'}>
            {line}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 pt-2 border-t border-white/10">
        <span className="text-[var(--os-success)] font-bold">$</span>
        <input
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              runCmd(input);
              setInput('');
            }
          }}
          placeholder="Type a command (try: neofetch or theme moonlit-web)..."
          className="flex-1 bg-transparent outline-none text-slate-100 text-xs"
        />
      </div>
    </div>
  );
}

function TelemetryWorkspace() {
  const edu = EDUCATION[0];
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Activity size={18} style={{ color: 'var(--os-primary)' }} />
        <h3 className="text-lg font-bold text-[var(--os-text)]">Now &amp; System Telemetry</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-2xl bg-white/5 border border-[var(--os-glass-border)]">
          <div className="text-xs text-[var(--os-muted)]">Academic Progress</div>
          <div className="text-2xl font-bold text-[var(--os-text)] mt-1">CGPA {edu.gpa.split(' ')[0]} / 10</div>
          <div className="text-xs mt-1" style={{ color: 'var(--os-primary)' }}>6th Semester · B.Tech CSE (AI)</div>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-[var(--os-glass-border)]">
          <div className="text-xs text-[var(--os-muted)]">Verified Repositories</div>
          <div className="text-2xl font-bold text-[var(--os-text)] mt-1">26 Public</div>
          <div className="text-xs mt-1" style={{ color: 'var(--os-secondary)' }}>Active Trio: MedSentry · LUXUDIES · Skylark</div>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-[var(--os-glass-border)]">
          <div className="text-xs text-[var(--os-muted)]">Research Output</div>
          <div className="text-2xl font-bold text-[var(--os-text)] mt-1">{PAPERS.length} IEEE Papers</div>
          <div className="text-xs mt-1" style={{ color: 'var(--os-success)' }}>IConSCEPT Best Paper Award</div>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-white/5 border border-[var(--os-glass-border)] space-y-2">
        <div className="text-sm font-semibold text-[var(--os-text)]">Currently focusing on</div>
        <ul className="text-xs text-[var(--os-muted)] space-y-1.5">
          <li>• Full-stack Next.js 16 + Supabase PostgreSQL systems with strict Row-Level Security</li>
          <li>• Production LLM tool-calling pipelines and hybrid OCR evaluation suites</li>
          <li>• Multispectral RGB-Thermal computer vision &amp; adversarial stability verification</li>
        </ul>
      </div>
    </div>
  );
}

function VisionLabWorkspace() {
  const [thermalMix, setThermalMix] = useState(55);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Eye size={18} style={{ color: 'var(--os-primary)' }} />
          <h3 className="text-lg font-bold text-[var(--os-text)]">RGB-Thermal Sensor Fusion Lab</h3>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-[var(--os-glass-border)] text-[var(--os-muted)]">
          KAIST Benchmark · 27.1% MR_night (HCDG)
        </span>
      </div>

      {/* Interactive Simulated Dual-Modality Preview */}
      <div className="relative h-56 rounded-2xl overflow-hidden border border-[var(--os-glass-border)] bg-black flex items-center justify-center">
        {/* RGB Base Layer */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 35% 55%, #1e293b 0%, #090d14 70%)',
          }}
        />
        {/* Thermal Overlay Clipped by Slider */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - thermalMix}% 0 0)`,
            background:
              'radial-gradient(circle at 35% 55%, #fb923c 0%, #e11d48 22%, #6d28d9 48%, #0f172a 85%)',
          }}
        />
        {/* Detection bounding box */}
        <div
          className="relative z-10 w-24 h-36 rounded-lg border-2 flex flex-col justify-between p-1.5"
          style={{ borderColor: 'var(--os-primary)' }}
        >
          <span
            className="text-[0.625rem] font-mono px-1 rounded self-start"
            style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
          >
            person 0.96
          </span>
          <span className="text-[0.5625rem] font-mono text-white/80">Swin-T × R50</span>
        </div>
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white/80 pointer-events-none"
          style={{ left: `${thermalMix}%` }}
        />
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-[var(--os-muted)]">Thermal Weight</span>
        <input
          type="range"
          min={0}
          max={100}
          value={thermalMix}
          onChange={(e) => setThermalMix(Number(e.target.value))}
          className="flex-1 accent-[var(--os-primary)]"
        />
        <span className="text-xs font-semibold text-[var(--os-text)] w-10 text-right">{thermalMix}%</span>
      </div>
    </div>
  );
}

function LockVaultWorkspace() {
  const { achievements, setActiveEgg, setActiveOverlayApp, unlockTheme } = useAppStore();

  const trigger = (egg: 'noir' | 'binks' | 'gear5' | 'satella') => {
    if (egg === 'satella') unlockTheme('witchs-eclipse');
    setActiveOverlayApp(null);
    setActiveEgg(egg);
  };

  return (
    <div className="flex flex-col items-center text-center gap-5 py-4">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center border"
        style={{
          background: 'var(--os-chip-1)',
          borderColor: 'var(--os-primary)',
          color: 'var(--os-primary)',
        }}
      >
        <Lock size={24} />
      </div>
      <div>
        <div className="text-2xl font-bold text-[var(--os-text)] font-tamil">வணக்கம், SubhashOS</div>
        <p className="text-xs text-[var(--os-muted)] mt-1">
          Unlocked achievements: {achievements.length} · Trigger hidden OS modes below
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button onClick={() => trigger('noir')} className="px-3.5 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/15 text-[var(--os-text)]">
          🕶️ Spider-Noir
        </button>
        <button onClick={() => trigger('binks')} className="px-3.5 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/15 text-[var(--os-text)]">
          🏴‍☠️ Binks&apos; Sake
        </button>
        <button onClick={() => trigger('gear5')} className="px-3.5 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/15 text-[var(--os-text)]">
          ☀️ Gear 5
        </button>
        <button onClick={() => trigger('satella')} className="px-3.5 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/15 text-[var(--os-text)]">
          🔮 Unlock Witch&apos;s Eclipse
        </button>
      </div>
    </div>
  );
}

function ShutdownOutro({ onReboot }: { onReboot: () => void }) {
  const [phase, setPhase] = useState<'stopping' | 'ready'>('stopping');

  useEffect(() => {
    const t = setTimeout(() => setPhase('ready'), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center"
    >
      {phase === 'stopping' ? (
        <div className="font-mono text-xs space-y-1.5 text-slate-300">
          <div>[ <span className="text-emerald-400">OK</span> ] Saving SubhashOS session state...</div>
          <div>[ <span className="text-emerald-400">OK</span> ] Unmounting Waybar &amp; audio daemons...</div>
          <div>[ <span className="text-amber-400">..</span> ] Powering down compositor...</div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card max-w-md w-full p-7 flex flex-col items-center gap-4"
        >
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5 border border-[var(--os-glass-border)]">
            <Power size={20} style={{ color: 'var(--os-secondary)' }} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--os-text)]">Session ended</h2>
            <p className="text-xs text-[var(--os-muted)] mt-1">
              Want to build something together or discuss AI / Full-Stack opportunities?
            </p>
          </div>
          <div className="flex items-center gap-3 w-full pt-2">
            <Link
              href="/contact"
              onClick={onReboot}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs font-semibold"
              style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
            >
              <Mail size={14} />
              <span>Email Subhash</span>
            </Link>
            <button
              onClick={onReboot}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs font-semibold bg-white/10 text-[var(--os-text)] hover:bg-white/15"
            >
              <RotateCcw size={14} />
              <span>Reboot OS</span>
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
