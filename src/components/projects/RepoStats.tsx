'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Project } from '@/data/projects';

export function RepoStats({ project }: { project: Project }) {
  // Language bar (simulate)
  const langPct = project.language === 'Python' ? 92.1 : project.language === 'TypeScript' ? 88.3 : 75.0;
  const otherPct = 100 - langPct;

  return (
    <div className="flex flex-col gap-4 h-full overflow-y-auto p-4">
      {/* About */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-2">About</div>
        <p className="text-xs text-[var(--os-text)] leading-relaxed mb-3">{project.description}</p>
        {project.tags && (
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag, i) => (
              <span
                key={tag}
                className="text-[0.6875rem] px-2.5 py-0.5 rounded-full"
                style={{
                  background: i === 0 ? 'var(--os-chip-1)' : i === 1 ? 'var(--os-chip-2)' : 'rgba(255,255,255,0.06)',
                  color: i === 0 ? 'var(--os-chip-1-fg)' : i === 1 ? 'var(--os-chip-2-fg)' : 'var(--os-muted)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-medium mt-3 hover:underline"
          style={{ color: 'var(--os-primary)' }}
        >
          <ExternalLink size={11} /> View on GitHub
        </a>
      </div>

      {/* Tech Stack */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-2">Tech stack</div>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map(tech => (
            <span
              key={tech}
              className="text-[0.6875rem] px-2.5 py-1 rounded-full bg-white/5 border border-[var(--os-glass-border)] text-[var(--os-text)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Languages bar */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3">Languages</div>
        <div className="h-2 rounded-full overflow-hidden flex mb-2 bg-white/10">
          <div
            className="h-full transition-all duration-500"
            style={{ width: `${langPct}%`, background: 'var(--os-primary)' }}
          />
          <div className="h-full flex-1" style={{ background: 'var(--os-secondary)' }} />
        </div>
        <div className="flex justify-between text-[0.6875rem] text-[var(--os-muted)]">
          <span style={{ color: 'var(--os-primary)' }}>{project.language} {langPct}%</span>
          <span>Other {otherPct.toFixed(1)}%</span>
        </div>
      </div>
    </div>
  );
}
