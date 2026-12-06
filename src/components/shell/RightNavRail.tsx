'use client';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Home,
  FolderGit2,
  FlaskConical,
  FileText,
  Mail,
  Play,
  Pause,
  type LucideIcon,
} from 'lucide-react';
import { useAppStore } from '@/store/app';
import { PLAYLIST, togglePlayPause } from '@/lib/audio/playerSingleton';

const PAGE_LINKS: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/projects', label: 'Projects', icon: FolderGit2 },
  { href: '/research', label: 'Research', icon: FlaskConical },
  { href: '/resume', label: 'Resume', icon: FileText },
  { href: '/contact', label: 'Contact', icon: Mail },
];

export function RightNavRail() {
  const pathname = usePathname();
  const router = useRouter();

  const {
    musicPlaying,
    musicTrackIdx,
    activeOverlayApp,
    setActiveOverlayApp,
    setWorkspaceDirection,
  } = useAppStore();

  const track = PLAYLIST[musicTrackIdx] || PLAYLIST[0];
  const currentIdx = PAGE_LINKS.findIndex((p) => p.href === pathname);

  const handleNavigate = (href: string, targetIdx: number) => {
    setActiveOverlayApp(null);
    if (href === pathname) return;
    setWorkspaceDirection(targetIdx >= currentIdx ? 1 : -1);
    router.push(href);
  };

  return (
    <aside
      aria-label="Workspace Navigation & Mini Player Rail"
      className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 waybar-pill flex-col items-center gap-2 py-3 px-2 rounded-full"
    >
      {PAGE_LINKS.map((item, idx) => {
        const Icon = item.icon;
        const isActive = !activeOverlayApp && pathname === item.href;

        return (
          <button
            key={item.href}
            type="button"
            onClick={() => handleNavigate(item.href, idx)}
            title={item.label}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            className="relative w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            style={{
              color: isActive
                ? 'var(--os-primary-fg)'
                : 'var(--os-muted)',
            }}
          >
            {isActive && (
              <motion.span
                layoutId="right-rail-active-pill"
                className="absolute inset-0 rounded-full -z-10"
                style={{ backgroundColor: 'var(--os-primary)' }}
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              />
            )}
            <Icon
              size={16}
              className={isActive ? '' : 'hover:text-[var(--os-primary)] transition-colors'}
            />
          </button>
        );
      })}

      <div className="w-5 h-[1px] bg-[var(--os-glass-border)] my-0.5" />

      {/* Pinned Circular Mini-Player */}
      <button
        type="button"
        onClick={togglePlayPause}
        title={`${musicPlaying ? 'Pause' : 'Play'}: ${track.title}`}
        aria-label={musicPlaying ? 'Pause music' : 'Play music'}
        className="relative w-10 h-10 rounded-full overflow-hidden flex items-center justify-center group border transition-transform hover:scale-105 cursor-pointer"
        style={{
          borderColor: musicPlaying ? 'var(--os-primary)' : 'var(--os-glass-border)',
          boxShadow: musicPlaying
            ? '0 0 14px color-mix(in srgb, var(--os-primary) 45%, transparent)'
            : 'none',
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
