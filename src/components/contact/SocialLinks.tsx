'use client';
import { motion } from 'framer-motion';
import { ExternalLink, Cpu, BarChart3, FlaskConical, Code2, Building2, Globe, MapPin, Check, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SOCIAL_LINKS, PERSONAL_INFO } from '@/data/resume';

const WHAT_I_DO: { icon: LucideIcon; label: string; desc: string }[] = [
  { icon: Cpu,          label: 'AI / ML Engineer',    desc: 'Deep learning, computer vision, NLP' },
  { icon: BarChart3,    label: 'Data Scientist',       desc: 'Analytics, ML pipelines, insights' },
  { icon: FlaskConical, label: 'Research Engineer',    desc: 'IEEE publications, novel algorithms' },
  { icon: Code2,        label: 'Software Developer',   desc: 'Full-stack, DevOps, cloud-native' },
];

export function SocialLinks() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-4 h-full overflow-y-auto p-4">
      {/* Availability banner */}
      <div
        className="glass-card p-4 text-center"
        style={{ border: '1px solid rgba(34,197,94,0.3)', background: 'rgba(34,197,94,0.05)' }}
      >
        <div className="flex items-center justify-center gap-2 mb-1">
          <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm font-bold text-green-400">{t('Available')}</span>
        </div>
        <p className="text-[0.625rem] text-gray-400">{PERSONAL_INFO.availability}</p>
        <div className="flex justify-center gap-2 mt-2 flex-wrap">
          {PERSONAL_INFO.work_modes?.map(m => (
            <span key={m} className="text-[0.5625rem] bg-green-500/10 border border-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
              {m}
            </span>
          ))}
        </div>
      </div>

      {/* What I Do */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3">{t('What I Do')}</div>
        <div className="space-y-2.5">
          {WHAT_I_DO.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex items-start gap-2.5">
              <span
                className="w-7 h-7 rounded-lg border border-[var(--os-glass-border)] flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}
              >
                <Icon size={13} />
              </span>
              <div>
                <div className="text-xs font-semibold text-[var(--os-text)]">{label}</div>
                <div className="text-[0.625rem] text-[var(--os-muted)]">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Connect With Me */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3">{t('Connect With Me')}</div>
        <div className="space-y-1">
          {SOCIAL_LINKS.map(({ platform, url, handle }) => (
            <motion.a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-white/5 transition-colors group cursor-pointer"
            >
              <div>
                <div className="text-xs font-medium text-[var(--os-text)] group-hover:text-[var(--os-primary)] transition-colors">
                  {platform}
                </div>
                <div className="text-[0.625rem] text-[var(--os-muted)] group-hover:text-[var(--os-primary)] transition-colors">
                  {handle}
                </div>
              </div>
              <ExternalLink size={11} className="text-[var(--os-muted)] group-hover:text-[var(--os-primary)] transition-colors" />
            </motion.a>
          ))}
        </div>
      </div>

      {/* Work modes */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3">{t('Work Preferences')}</div>
        <div className="space-y-2">
          {[
            { label: 'Full-time', icon: Building2 },
            { label: 'Remote Work', icon: Globe },
            { label: 'On-site (Chennai)', icon: MapPin },
            { label: 'Research Projects', icon: FlaskConical },
          ].map(({ label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-2.5 text-xs text-[var(--os-muted)]">
              <Icon size={13} style={{ color: 'var(--os-primary)' }} />
              <span className="text-[var(--os-text)]">{label}</span>
              <Check size={12} className="ml-auto" style={{ color: 'var(--os-success)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
