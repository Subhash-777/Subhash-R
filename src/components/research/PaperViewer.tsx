'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Trophy, Award, ArrowRight } from 'lucide-react';
import { ResearchPaper } from '@/data/research';

const TABS = ['Abstract', 'Document Sections', 'Authors', 'Figures', 'References', 'Keywords', 'Metrics'];

export function PaperViewer({ paper }: { paper: ResearchPaper }) {
  const [activeTab, setActiveTab] = useState('Abstract');

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={paper.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col h-full"
      >
        {/* Paper header */}
        <div className="px-6 py-5 border-b border-[var(--os-glass-border)] flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-lg font-bold text-[var(--os-text)] leading-snug mb-2">{paper.title}</h2>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--os-muted)]">
                {paper.authors.map((author, i) => (
                  <span key={author}>
                    <span
                      className={author.toLowerCase().includes('subhash') ? 'font-semibold' : ''}
                      style={author.toLowerCase().includes('subhash') ? { color: 'var(--os-primary)' } : undefined}
                    >
                      {author}
                    </span>
                    {i < paper.authors.length - 1 && <span className="text-[var(--os-muted)]">;</span>}
                  </span>
                ))}
              </div>
            </div>

            {/* PDF Button */}
            {paper.pdfUrl && (
              <a
                href={paper.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-semibold px-3.5 py-1.5 rounded-full transition-transform active:scale-95 flex-shrink-0"
                style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
              >
                <FileText size={13} />
                PDF
              </a>
            )}
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex items-center gap-0 px-6 border-b border-[var(--os-glass-border)] flex-shrink-0 overflow-x-auto">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="relative px-4 py-2.5 text-xs font-medium whitespace-nowrap transition-colors"
              style={{ color: activeTab === tab ? 'var(--os-primary)' : 'var(--os-muted)' }}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                  style={{ backgroundColor: 'var(--os-primary)' }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 pb-24 lg:pb-5">
          <AnimatePresence mode="wait">
            {activeTab === 'Abstract' && (
              <motion.div
                key="abstract"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <h3 className="text-sm font-semibold" style={{ color: 'var(--os-primary)' }}>Abstract</h3>
                {paper.abstract.split('\n\n').map((para, i) => (
                  <p key={i} className="text-sm text-[var(--os-text)] leading-relaxed">
                    {para}
                  </p>
                ))}
                {paper.award && (
                  <div
                    className="mt-4 p-3.5 rounded-2xl border space-y-2"
                    style={{ borderColor: 'var(--os-secondary)', background: 'var(--os-chip-2)' }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-lg border border-[var(--os-glass-border)] flex items-center justify-center shrink-0"
                        style={{ background: 'var(--os-chip-2)', color: 'var(--os-secondary)' }}
                      >
                        <Trophy size={15} />
                      </span>
                      <div>
                        <div className="text-xs font-semibold" style={{ color: 'var(--os-secondary)' }}>{paper.award}</div>
                        <div className="text-[0.6875rem] text-[var(--os-muted)]">{paper.conference}</div>
                      </div>
                    </div>
                    {paper.certificateUrl && (
                      <a
                        href={paper.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline transition-colors"
                        style={{ color: 'var(--os-secondary)' }}
                      >
                        <Award size={12} />
                        View Certificate
                        <ArrowRight size={11} />
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            )}
            {activeTab === 'Authors' && (
              <motion.div key="authors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--os-primary)' }}>Authors</h3>
                <div className="space-y-2">
                  {paper.authors.map((author, i) => {
                    const isSubhash = author.toLowerCase().includes('subhash');
                    return (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-[var(--os-glass-border)]">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                          style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}
                        >
                          {author[0]}
                        </div>
                        <div>
                          <div
                            className="text-sm font-medium"
                            style={{ color: isSubhash ? 'var(--os-primary)' : 'var(--os-text)' }}
                          >
                            {author}
                          </div>
                          {isSubhash && (
                            <div className="text-[0.6875rem] text-[var(--os-muted)]">Amrita Vishwa Vidyapeetham, Chennai</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
            {activeTab === 'Keywords' && (
              <motion.div key="keywords" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--os-primary)' }}>Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {paper.keywords.map(kw => (
                    <span
                      key={kw}
                      className="text-xs px-3 py-1 rounded-full bg-white/5 border border-[var(--os-glass-border)] text-[var(--os-text)]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
            {activeTab === 'Metrics' && (
              <motion.div key="metrics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--os-primary)' }}>Metrics</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Citations', value: '0' },
                    { label: 'References', value: '24' },
                    { label: 'Full Text Views', value: '142' },
                    { label: 'Downloads', value: '38' },
                  ].map(m => (
                    <div key={m.label} className="glass-card p-3 text-center">
                      <div className="text-xl font-bold" style={{ color: 'var(--os-primary)' }}>{m.value}</div>
                      <div className="text-[0.6875rem] text-[var(--os-muted)] mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
            {!['Abstract', 'Authors', 'Keywords', 'Metrics'].includes(activeTab) && (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-sm text-[var(--os-muted)]">{activeTab} section — full content available in IEEE publication.</p>
                {paper.pdfUrl && (
                  <a
                    href={paper.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 text-xs hover:underline"
                    style={{ color: 'var(--os-primary)' }}
                  >
                    → View in IEEE Xplore
                  </a>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
