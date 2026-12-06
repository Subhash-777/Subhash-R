'use client';
import { motion } from 'framer-motion';
import { FileText, Trophy } from 'lucide-react';
import { ResearchPaper, PAPERS } from '@/data/research';

export function PaperList({ selected, onSelect }: { selected: ResearchPaper; onSelect: (p: ResearchPaper) => void }) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--os-glass-border)]">
        <span className="text-xs font-semibold text-[var(--os-muted)]">Research papers</span>
        <span className="text-xs font-bold" style={{ color: 'var(--os-primary)' }}>{PAPERS.length}</span>
      </div>

      {/* Paper cards */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden space-y-1 pb-24 lg:pb-4 custom-scrollbar">
        {PAPERS.map((paper) => {
          const isActive = paper.id === selected.id;
          return (
            <motion.button
              key={paper.id}
              onClick={() => onSelect(paper)}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              className="w-full text-left px-4 py-3 transition-all border-l-2 cursor-pointer"
              style={
                isActive
                  ? { borderColor: 'var(--os-primary)', background: 'var(--os-chip-1)' }
                  : { borderColor: 'transparent' }
              }
            >
              {/* Active indicator + icon */}
              <div className="flex items-start gap-2 mb-1">
                {isActive && (
                  <div className="w-2 h-2 rounded-full mt-1 flex-shrink-0 animate-pulse" style={{ background: 'var(--os-primary)' }} />
                )}
                <FileText size={14} style={{ color: isActive ? 'var(--os-primary)' : 'var(--os-muted)' }} />
                <span
                  className="text-xs leading-tight font-medium"
                  style={{ color: isActive ? 'var(--os-text)' : 'var(--os-muted)' }}
                >
                  {paper.title}
                </span>
              </div>

              {/* PDF badge */}
              <div className="flex items-center gap-1.5 ml-6 mb-1">
                <span className="text-[0.5625rem] border border-red-500/40 text-red-400 px-1.5 py-0.5 rounded">PDF</span>
                {paper.award && (
                  <span className="flex items-center gap-1 text-[0.625rem] font-medium" style={{ color: 'var(--os-secondary)' }}>
                    <Trophy size={9} /> Best Paper
                  </span>
                )}
              </div>

              {/* Authors */}
              <div className="text-[0.625rem] text-gray-500 ml-6 truncate">
                {paper.authors.join('; ')}
              </div>
              <div className="text-[0.625rem] text-gray-600 ml-6">{paper.conference}</div>
              <div className="text-[0.625rem] text-gray-600 ml-6">{paper.dates}</div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
