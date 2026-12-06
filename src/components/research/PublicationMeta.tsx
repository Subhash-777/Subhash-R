'use client';
import { Building2, MapPin, Calendar, Clock, Hash, Link2, FileText, Trophy, Award, type LucideIcon } from 'lucide-react';
import { ResearchPaper } from '@/data/research';

export function PublicationMeta({ paper }: { paper: ResearchPaper }) {
  const metaItems: { label: string; value: string; icon: LucideIcon; href?: string }[] = [
    { label: 'Conference', value: paper.conference, icon: Building2 },
    { label: 'Date of Conference', value: paper.dates, icon: Calendar },
    ...(paper.dateAddedIEEE ? [{ label: 'Date Added to IEEE Xplore', value: paper.dateAddedIEEE, icon: Clock }] : []),
    { label: 'ISBN Information', value: '—', icon: Hash },
    { label: 'DOI', value: paper.doi, icon: Link2, href: paper.doiUrl },
    { label: 'Conference Location', value: paper.location, icon: MapPin },
  ];

  return (
    <div className="flex flex-col gap-4 p-4 h-full overflow-y-auto">
      {/* Published in */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-1">Published in</div>
        <div className="text-xs text-[var(--os-text)] leading-relaxed font-medium">{paper.conferenceFull}</div>
      </div>

      {/* Metadata list */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3">Publication details</div>
        <div className="space-y-3">
          {metaItems.map(({ label, value, icon: Icon, href }) => (
            <div key={label} className="flex items-start gap-3 border-b border-[var(--os-glass-border)] pb-3 last:border-0 last:pb-0">
              <span
                className="w-6 h-6 rounded-md border border-[var(--os-glass-border)] flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}
              >
                <Icon size={12} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-[0.625rem] text-[var(--os-muted)] mb-0.5">{label}</div>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs hover:underline transition-colors break-all"
                    style={{ color: 'var(--os-primary)' }}
                  >
                    {value}
                  </a>
                ) : (
                  <div className="text-xs text-[var(--os-text)] break-all">{value}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PDF Button */}
      {paper.pdfUrl && (
        <a
          href={paper.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full text-sm font-semibold transition-transform active:scale-95"
          style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
        >
          <FileText size={15} />
          View PDF on IEEE
        </a>
      )}

      {/* Award badge + Certificate */}
      {paper.award && (
        <div className="glass-card p-4 space-y-3" style={{ borderColor: 'var(--os-secondary)' }}>
          <div className="flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-xl border border-[var(--os-glass-border)] flex items-center justify-center shrink-0"
              style={{ background: 'var(--os-chip-2)', color: 'var(--os-secondary)' }}
            >
              <Trophy size={17} />
            </span>
            <div>
              <div className="text-xs font-bold" style={{ color: 'var(--os-secondary)' }}>{paper.award}</div>
              <div className="text-[0.625rem] text-[var(--os-muted)]">{paper.conference} · {paper.year}</div>
            </div>
          </div>
          {paper.certificateUrl && (
            <a
              href={paper.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2 rounded-full border border-yellow-500/40
                text-yellow-400 hover:bg-yellow-500/10 transition-colors text-xs font-medium"
            >
              <Award size={13} />
              View Certificate
            </a>
          )}
        </div>
      )}
    </div>
  );
}
