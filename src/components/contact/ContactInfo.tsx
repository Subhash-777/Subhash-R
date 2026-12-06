'use client';
import { MapPin, Mail, Phone, Clock, Calendar, Send, FileText, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/resume';

const ICONS: Record<string, React.ElementType> = { MapPin, Mail, Phone, Clock, Calendar, Send };

const INFO_ITEMS = [
  { icon: 'MapPin',   label: 'Location',          value: 'Chennai, Tamil Nadu, India', href: undefined },
  { icon: 'Mail',     label: 'Email',              value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
  { icon: 'Phone',    label: 'Phone',              value: PERSONAL_INFO.phone, href: `tel:${PERSONAL_INFO.phone}` },
  { icon: 'Clock',    label: 'Response Time',      value: PERSONAL_INFO.responseTime, href: undefined },
  { icon: 'Calendar', label: 'Availability',       value: PERSONAL_INFO.availability, href: undefined },
  { icon: 'Send',     label: 'Preferred Contact',  value: PERSONAL_INFO.preferredContact, href: undefined },
];

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-4 h-full overflow-y-auto p-4">
      {/* Contact Info */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-text)] mb-3">Contact info</div>
        <div className="space-y-3">
          {INFO_ITEMS.map(({ icon, label, value, href }) => {
            const Icon = ICONS[icon];
            const content = (
              <div className={`flex items-start gap-3 ${href ? 'group cursor-pointer' : ''}`}>
                <div
                  className="w-7 h-7 rounded-lg border border-[var(--os-glass-border)] flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}
                >
                  <Icon size={12} />
                </div>
                <div>
                  <div className="text-[0.625rem] text-[var(--os-muted)]">{label}</div>
                  <div className={`text-xs font-medium mt-0.5 ${href ? 'text-[var(--os-primary)] group-hover:underline' : 'text-[var(--os-text)]'}`}>
                    {value}
                  </div>
                </div>
              </div>
            );

            return href ? (
              <a key={label} href={href} className="block transition-colors">{content}</a>
            ) : (
              <div key={label}>{content}</div>
            );
          })}
        </div>
      </div>

      {/* Resume Link */}
      <a
        href="/Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="glass-card p-4 hover:border-[var(--os-primary)]/40 transition-all group block"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl border border-[var(--os-glass-border)] flex items-center justify-center"
            style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}
          >
            <FileText size={18} />
          </div>
          <div>
            <div className="text-xs font-semibold text-[var(--os-text)] group-hover:text-[var(--os-primary)] transition-colors">Resume.pdf</div>
            <div className="text-[0.625rem] text-[var(--os-muted)]">Click to view / download</div>
          </div>
        </div>
      </a>

      {/* Let's Collaborate card */}
      <div
        className="glass-card p-5 text-center"
        style={{
          background: 'color-mix(in srgb, var(--os-primary) 10%, var(--os-glass))',
          border: '1px solid var(--os-glass-border)',
        }}
      >
        <div
          className="w-11 h-11 rounded-2xl border border-[var(--os-glass-border)] flex items-center justify-center mx-auto mb-3"
          style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}
        >
          <Sparkles size={20} />
        </div>
        <div className="text-sm font-bold text-[var(--os-text)] mb-1">Let&apos;s collaborate</div>
        <p className="text-[0.625rem] text-[var(--os-muted)] leading-relaxed">
          Open to research opportunities, internships, and exciting projects. Let&apos;s build something meaningful.
        </p>
        <div className="flex flex-wrap justify-center gap-1.5 mt-3">
          {['AI/ML', 'DevOps', 'Research', 'Open Source'].map((tag, idx) => (
            <span
              key={tag}
              className="text-[0.5625rem] border border-[var(--os-glass-border)] px-2 py-0.5 rounded-full font-medium"
              style={{
                background: idx % 2 === 0 ? 'var(--os-chip-1)' : 'var(--os-chip-3)',
                color: 'var(--os-text)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
