'use client';
import { Github, Linkedin, Code2, BookOpen, GraduationCap, FileDown, Play, Pause, type LucideIcon } from 'lucide-react';
import { SOCIAL_LINKS } from '@/data/resume';
import { useAppStore } from '@/store/app';
import { useExportPDF } from '@/hooks/useExportPDF';
import { PROJECT_BANK } from '@/data/projectBank';
import { PLAYLIST, togglePlayPause } from '@/lib/audio/playerSingleton';

const ICON_MAP: Record<string, LucideIcon> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code2,
  'IEEE Xplore': BookOpen,
  'Google Scholar': GraduationCap,
};

export function AppRail() {
  const {
    musicPlaying,
    musicTrackIdx,
    selectedProjectIds,
    selectedRole,
    customRoleTitle,
  } = useAppStore();
  const { exportPDF, isExporting } = useExportPDF();

  const selectedProjects = selectedProjectIds
    .map((id) => PROJECT_BANK.find((p) => p.id === id))
    .filter(Boolean) as typeof PROJECT_BANK;

  const track = PLAYLIST[musicTrackIdx] || PLAYLIST[0];

  return (
    <aside
      aria-label="App Rail"
      className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 waybar-pill flex-col items-center gap-2 py-3 px-2 rounded-full"
    >
      {SOCIAL_LINKS.map((item) => {
        const Icon = ICON_MAP[item.platform] || BookOpen;
        return (
          <a
            key={item.platform}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${item.platform} (${item.handle})`}
            aria-label={item.platform}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--os-muted)] hover:text-[var(--os-primary)] hover:bg-white/10 transition-colors"
          >
            <Icon size={16} />
          </a>
        );
      })}

      {/* Quick Export Resume PDF */}
      <button
        onClick={() => exportPDF(selectedProjects, selectedRole, customRoleTitle)}
        disabled={isExporting}
        title="Download Resume PDF"
        aria-label="Download Resume PDF"
        className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--os-muted)] hover:text-[var(--os-primary)] hover:bg-white/10 transition-colors disabled:opacity-40"
      >
        <FileDown size={16} />
      </button>

      <div className="w-5 h-[1px] bg-[var(--os-glass-border)] my-0.5" />

      {/* Pinned Circular Mini-Player */}
      <button
        onClick={togglePlayPause}
        title={`${musicPlaying ? 'Pause' : 'Play'}: ${track.title}`}
        aria-label={musicPlaying ? 'Pause music' : 'Play music'}
        className="relative w-10 h-10 rounded-full overflow-hidden flex items-center justify-center group border transition-transform hover:scale-105"
        style={{
          borderColor: musicPlaying ? 'var(--os-primary)' : 'var(--os-glass-border)',
          boxShadow: musicPlaying ? '0 0 14px color-mix(in srgb, var(--os-primary) 45%, transparent)' : 'none',
        }}
      >
        <img
          src={track.cover}
          alt={track.title}
          className={`w-full h-full object-cover opacity-75 group-hover:opacity-50 transition-opacity ${
            musicPlaying ? 'animate-spin-slow' : ''
          }`}
        />
        <span className="absolute inset-0 flex items-center justify-center text-white drop-shadow">
          {musicPlaying ? <Pause size={13} /> : <Play size={13} className="translate-x-[1px]" />}
        </span>
      </button>
    </aside>
  );
}
