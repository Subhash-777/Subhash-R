'use client';
import Link from 'next/link';
import { EDUCATION, PERSONAL_INFO } from '@/data/resume';
import { useAppStore } from '@/store/app';
import { useExportPDF } from '@/hooks/useExportPDF';
import { PROJECT_BANK } from '@/data/projectBank';
import { ArrowUpRight, FileDown } from 'lucide-react';

export function WhoamiCard() {
  const { selectedProjectIds, selectedRole, customRoleTitle } = useAppStore();
  const { exportPDF, isExporting } = useExportPDF();

  const selectedProjects = selectedProjectIds
    .map((id) => PROJECT_BANK.find((p) => p.id === id))
    .filter(Boolean) as typeof PROJECT_BANK;

  const edu = EDUCATION[0];

  return (
    <div className="glass-card p-5 w-full flex flex-col gap-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold" style={{ color: 'var(--os-primary)' }}>
          {PERSONAL_INFO.name} · Chennai
        </span>
        <span
          className="inline-flex items-center gap-1.5 text-[0.6875rem] font-medium px-2.5 py-0.5 rounded-full"
          style={{
            background: 'rgba(52, 211, 153, 0.14)',
            color: 'var(--os-success)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          Open to work
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--os-text)] leading-tight">
          AI Engineer &amp; Builder
        </h1>
        <p className="text-xs text-[var(--os-muted)] mt-1">
          {edu.degree} · CGPA {edu.gpa}
        </p>
      </div>

      <ul className="space-y-1.5 text-[0.8125rem] text-[var(--os-text)]">
        <li className="flex items-start gap-2">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--os-secondary)' }} />
          <span>2× IEEE Published Researcher (Best Paper Award)</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--os-primary)' }} />
          <span>Full-stack systems, mobile apps &amp; LLM tool-calling agents</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--os-tertiary)' }} />
          <span>Linux / Hyprland daily driver &amp; open-source builder</span>
        </li>
      </ul>

      <div className="flex items-center gap-2.5 pt-1">
        <Link
          href="/projects"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-full text-xs font-semibold transition-transform active:scale-95"
          style={{
            backgroundColor: 'var(--os-primary)',
            color: 'var(--os-primary-fg)',
          }}
        >
          <span>Explore projects</span>
          <ArrowUpRight size={14} />
        </Link>
        <button
          onClick={() => exportPDF(selectedProjects, selectedRole, customRoleTitle)}
          disabled={isExporting}
          className="inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-full text-xs font-semibold text-[var(--os-text)] bg-white/5 border border-[var(--os-glass-border)] hover:bg-white/10 transition-colors disabled:opacity-50"
        >
          <FileDown size={14} />
          <span>{isExporting ? 'Exporting...' : 'Resume PDF'}</span>
        </button>
      </div>
    </div>
  );
}
