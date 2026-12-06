'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  Linkedin,
  Code2,
  BookOpen,
  FileDown,
  Search,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';
import { SOCIAL_LINKS } from '@/data/resume';
import { useAppStore } from '@/store/app';
import { useExportPDF } from '@/hooks/useExportPDF';
import { PROJECT_BANK } from '@/data/projectBank';

const ICON_MAP: Record<string, LucideIcon> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code2,
  'IEEE Xplore': BookOpen,
};

export function LeftSocialRail() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(false);

  const {
    selectedProjectIds,
    selectedRole,
    customRoleTitle,
    setPaletteOpen,
  } = useAppStore();
  const { exportPDF, isExporting } = useExportPDF();

  // Fixed on Home & Contact; hover-to-reveal on Projects, Research, and Resume
  const isPinned = pathname === '/' || pathname === '/contact';
  const isVisible = isPinned || hovered;

  useEffect(() => {
    setHovered(false);
  }, [pathname]);

  const selectedProjects = selectedProjectIds
    .map((id) => PROJECT_BANK.find((p) => p.id === id))
    .filter(Boolean) as typeof PROJECT_BANK;

  return (
    <aside
      aria-label="Social & Quick Search Rail"
      onMouseEnter={() => {
        if (!isPinned) setHovered(true);
      }}
      onMouseLeave={() => {
        if (!isPinned) setHovered(false);
      }}
      onFocusCapture={() => {
        if (!isPinned) setHovered(true);
      }}
      onBlurCapture={(e) => {
        if (!isPinned && !e.currentTarget.contains(e.relatedTarget as Node)) {
          setHovered(false);
        }
      }}
      className={`hidden lg:flex fixed left-0 top-1/2 -translate-y-1/2 z-[45] items-center ${
        isPinned
          ? 'pl-4 pointer-events-auto'
          : isVisible
            ? 'pl-4 pr-3 py-4 pointer-events-auto'
            : 'w-5 h-32 pointer-events-auto'
      }`}
    >
      {/* Subtle Left-Edge Hover Cue when collapsed on /projects, /research, /resume */}
      <AnimatePresence>
        {!isPinned && !hovered && (
          <motion.div
            key="left-rail-handle"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.14 }}
            title="Hover to reveal social & search rail"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-16 rounded-r-full waybar-pill border-l-0 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight size={10} style={{ color: 'var(--os-primary)' }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Frosted Social + Search Pill */}
      <AnimatePresence initial={false}>
        {isVisible && (
          <motion.div
            key={isPinned ? 'pinned-left-rail' : 'hover-left-rail'}
            initial={isPinned ? false : { opacity: 0, x: -56, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -56, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="waybar-pill flex flex-col items-center gap-2 py-3 px-2 rounded-full"
          >
            {SOCIAL_LINKS.filter((item) => item.platform !== 'Google Scholar').map((item) => {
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
              type="button"
              onClick={() => exportPDF(selectedProjects, selectedRole, customRoleTitle)}
              disabled={isExporting}
              title="Download Resume PDF"
              aria-label="Download Resume PDF"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--os-muted)] hover:text-[var(--os-primary)] hover:bg-white/10 transition-colors disabled:opacity-40"
            >
              <FileDown size={16} />
            </button>

            <div className="w-5 h-[1px] bg-[var(--os-glass-border)] my-0.5" />

            {/* Search Bar Trigger (replaces Mini-Player slot on Left Rail) */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              title="Open Search Bar (Ctrl+K)"
              aria-label="Open Search Bar (Ctrl+K)"
              className="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:scale-105 cursor-pointer"
              style={{
                background: 'var(--os-chip-1)',
                borderColor: 'var(--os-glass-border)',
                color: 'var(--os-primary)',
              }}
            >
              <Search size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
