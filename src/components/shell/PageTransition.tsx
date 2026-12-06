'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/store/app';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const direction = useAppStore((s) => s.workspaceDirection);
  const hasPinnedLeftRail = pathname === '/' || pathname === '/contact';

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, x: direction * 36 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: direction * -24 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full h-full flex-1 flex flex-col min-h-0 lg:pr-16 ${
          hasPinnedLeftRail ? 'lg:pl-16' : ''
        }`}
        style={{
          overflowY: 'auto',
          overflowX: 'hidden',
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
