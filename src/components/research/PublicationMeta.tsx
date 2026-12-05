'use client';
import { ExternalLink, MapPin, Calendar, Hash } from 'lucide-react';
import { ResearchPaper } from '@/data/research';

export function PublicationMeta({ paper }: { paper: ResearchPaper }) {
  const metaItems = [
    { label: 'Conference', value: paper.conference, icon: '🏛️' },
    { label: 'Date of Conference', value: paper.dates, icon: '📅' },
    ...(paper.dateAddedIEEE ? [{ label: 'Date Added to IEEE Xplore', value: paper.dateAddedIEEE, icon: '📋' }] : []),
    { label: 'ISBN Information', value: '—', icon: '#️⃣' },
    { label: 'DOI', value: paper.doi, icon: '🔗', href: paper.doiUrl },
    { label: 'Conference Location', value: paper.location, icon: '📍' },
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
          {metaItems.map(({ label, value, icon, href }) => (
            <div key={label} className="flex items-start gap-3 border-b border-[var(--os-glass-border)] pb-3 last:border-0 last:pb-0">
              <span className="text-xs mt-0.5">{icon}</span>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] text-[var(--os-muted)] mb-0.5">{label}</div>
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
          📄 View PDF on IEEE
        </a>
      )}

      {/* Award badge + Certificate */}
      {paper.award && (
        <div className="glass-card p-4 space-y-3" style={{ borderColor: 'var(--os-secondary)' }}>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏆</span>
            <div>
              <div className="text-xs font-bold" style={{ color: 'var(--os-secondary)' }}>{paper.award}</div>
              <div className="text-[10px] text-[var(--os-muted)]">{paper.conference} · {paper.year}</div>
            </div>
          </div>
          {paper.certificateUrl && (
            <a
              href={paper.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-yellow-500/40
                text-yellow-400 hover:bg-yellow-500/10 transition-colors text-xs font-medium"
            >
              🎖️ View Certificate
            </a>
          )}
        </div>
      )}
    </div>
  );
}
