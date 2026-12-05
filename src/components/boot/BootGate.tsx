'use client';
import { useEffect } from 'react';
import { useAppStore } from '@/store/app';
import BootAnimation from './BootAnimation';

export function BootGate({ children }: { children: React.ReactNode }) {
  const bootComplete = useAppStore((s) => s.bootComplete);
  const setBootComplete = useAppStore((s) => s.setBootComplete);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('subhashos_booted') === '1') {
        setBootComplete(true);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, [setBootComplete]);

  return (
    <>
      {!bootComplete && <BootAnimation />}
      <div style={{ opacity: bootComplete ? 1 : 0, transition: 'opacity 0.45s ease 0.1s' }}>
        {children}
      </div>
    </>
  );
}
