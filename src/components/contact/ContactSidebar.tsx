'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, ExternalLink, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '@/data/resume';
import { useAppStore } from '@/store/app';

export function ContactSidebar() {
  const [copied, setCopied] = useState(false);
  const addToast = useAppStore(s => s.addToast);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    addToast({
      id: `toast-${Date.now()}`,
      type: 'info',
      title: 'Copied to Clipboard!',
      message: `${PERSONAL_INFO.email} copied`,
      icon: '📋',
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col justify-between w-full lg:w-[23.75rem] xl:w-[25rem] glass-card rounded-3xl p-6 sm:p-7 relative overflow-hidden shrink-0">
      <div className="z-10 flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--os-success)' }} />
            <span className="text-xs font-semibold" style={{ color: 'var(--os-success)' }}>Open to opportunities</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--os-text)] mb-3 leading-tight">
            Let&apos;s build <br />
            <span style={{ color: 'var(--os-primary)' }}>something</span><br />
            meaningful.
          </h1>
          <p className="text-[var(--os-muted)] text-xs sm:text-sm leading-relaxed max-w-sm">
            I&apos;m currently looking for full-time roles, research collaborations, and exciting open-source projects.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="group flex items-center justify-between gap-3.5 cursor-pointer w-full p-2.5 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-[var(--os-glass-border)]" onClick={handleCopyEmail}>
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-[var(--os-glass-border)] flex items-center justify-center shrink-0">
                <Mail className="text-[var(--os-primary)]" size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-[0.6875rem] text-[var(--os-muted)] mb-0.5">Email (tap to copy)</div>
                <div className="text-xs sm:text-sm font-medium text-[var(--os-text)] truncate">{PERSONAL_INFO.email}</div>
              </div>
            </div>

            <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[var(--os-muted)] hover:text-[var(--os-primary)] transition-all shrink-0" aria-label="Copy Email">
              {copied ? <Check size={16} style={{ color: 'var(--os-success)' }} /> : <Copy size={16} />}
            </button>
          </div>

          <a href={`tel:${PERSONAL_INFO.phone}`} className="group flex items-center gap-3.5 cursor-pointer w-full p-2.5 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-[var(--os-glass-border)]">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-[var(--os-glass-border)] flex items-center justify-center shrink-0">
              <Phone className="text-[var(--os-primary)]" size={18} />
            </div>
            <div>
              <div className="text-[0.6875rem] text-[var(--os-muted)] mb-0.5">Phone</div>
              <div className="text-xs sm:text-sm font-medium text-[var(--os-text)]">{PERSONAL_INFO.phone}</div>
            </div>
          </a>

          <div className="group flex items-center gap-3.5 w-full p-2.5 rounded-2xl">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-[var(--os-glass-border)] flex items-center justify-center shrink-0">
              <MapPin className="text-[var(--os-secondary)]" size={18} />
            </div>
            <div>
              <div className="text-[0.6875rem] text-[var(--os-muted)] mb-0.5">Location</div>
              <div className="text-xs sm:text-sm font-medium text-[var(--os-text)]">Chennai, Tamil Nadu, India</div>
            </div>
          </div>
        </div>
      </div>

      <div className="z-10 mt-6 pt-4 border-t border-[var(--os-glass-border)]">
        <div className="text-xs font-medium text-[var(--os-muted)] mb-3">Connect</div>
        <div className="flex flex-wrap gap-2.5">
          {SOCIAL_LINKS.filter((item) => item.platform !== 'Google Scholar').map(({ platform, url }) => (
            <motion.a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="px-3.5 py-1.5 rounded-full bg-white/5 border border-[var(--os-glass-border)] text-xs font-medium text-[var(--os-text)] hover:border-[var(--os-primary)]/40 hover:bg-white/10 transition-all flex items-center gap-1.5"
            >
              {platform}
              <ExternalLink size={11} className="opacity-60" style={{ color: 'var(--os-primary)' }} />
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
