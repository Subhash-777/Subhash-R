'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FolderOpen, FlaskConical, FileText, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/app';

const NAV_ITEMS = [
  { href: '/', label: 'Home', Icon: Home, idx: 0 },
  { href: '/projects', label: 'Projects', Icon: FolderOpen, idx: 1 },
  { href: '/research', label: 'Research', Icon: FlaskConical, idx: 2 },
  { href: '/resume', label: 'Resume', Icon: FileText, idx: 3 },
  { href: '/contact', label: 'Contact', Icon: Mail, idx: 4 },
];

export function BottomDock() {
  const pathname = usePathname();
  const setWorkspaceDirection = useAppStore((s) => s.setWorkspaceDirection);
  const setActiveOverlayApp = useAppStore((s) => s.setActiveOverlayApp);
  const currentIdx = NAV_ITEMS.findIndex((i) => i.href === pathname);

  return (
    <nav
      className="lg:hidden fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-300"
      style={{ bottom: 'calc(0.5rem + var(--sab, 0px))' }}
    >
      <motion.div
        layout
        className="flex items-center justify-center gap-1 px-2.5 py-1.5 waybar-pill rounded-full"
      >
        {NAV_ITEMS.map(({ href, label, Icon, idx }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              onClick={() => {
                setActiveOverlayApp(null);
                setWorkspaceDirection(idx >= currentIdx ? 1 : -1);
              }}
            >
              <motion.div
                whileTap={{ scale: 0.94 }}
                className="relative flex flex-col items-center justify-center w-12 h-11 rounded-2xl cursor-pointer transition-colors"
              >
                {isActive && (
                  <motion.div
                    layoutId="dock-bg-glow"
                    className="absolute inset-0 rounded-2xl -z-10"
                    style={{
                      background: 'var(--os-chip-1)',
                      border: '1px solid var(--os-glass-border)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                  />
                )}
                <Icon
                  size={18}
                  style={{ color: isActive ? 'var(--os-primary)' : 'var(--os-muted)' }}
                  strokeWidth={isActive ? 2.4 : 1.9}
                />
                <span
                  className="text-[0.5625rem] font-semibold mt-0.5"
                  style={{ color: isActive ? 'var(--os-primary)' : 'var(--os-muted)' }}
                >
                  {label}
                </span>
              </motion.div>
            </Link>
          );
        })}
      </motion.div>
    </nav>
  );
}
