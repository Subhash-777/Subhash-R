'use client';
import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/app';
import { useExportPDF } from '@/hooks/useExportPDF';
import { Pencil, Download } from 'lucide-react';
import { SYSTEM_SUMMARY_LINES } from '@/data/resume';
import { PROJECT_BANK } from '@/data/projectBank';

export function ResumeLeftSidebar() {
  const [logVisible, setLogVisible] = useState<boolean[]>([]);
  const { selectedProjectIds, selectedRole, customRoleTitle, openEditMode } = useAppStore();
  const { exportPDF, isExporting, exportingLines } = useExportPDF();

  const selectedProjects = selectedProjectIds
    .map(id => PROJECT_BANK.find(p => p.id === id))
    .filter(Boolean) as typeof PROJECT_BANK;

  useEffect(() => {
    SYSTEM_SUMMARY_LINES.forEach((_, i) => {
      setTimeout(() => {
        setLogVisible(prev => { const n = [...prev]; n[i] = true; return n; });
      }, 600 + i * 350);
    });
  }, []);

  const profileSummary = [
    { label: 'Status', value: 'Available', colorVar: 'var(--os-success)' },
    { label: 'Specialization', value: 'AI & Machine Learning', colorVar: 'var(--os-primary)' },
    { label: 'Location', value: 'Chennai, India', colorVar: 'var(--os-text)' },
    { label: 'Experience', value: 'Fresher', colorVar: 'var(--os-text)' },
    { label: 'Languages', value: 'English, Tamil', colorVar: 'var(--os-text)' },
  ];

  return (
    <div className="flex flex-col gap-4 h-full overflow-y-auto p-4 pb-24">
      {/* Action Buttons */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3">
          Resume actions
        </div>
        <div className="space-y-2">
          <button
            onClick={() => {
              const pin = process.env.NEXT_PUBLIC_EDIT_PIN;
              if (pin) {
                const input = window.prompt('Enter Edit Mode PIN:');
                if (input === pin) openEditMode();
                else if (input !== null) alert('Incorrect PIN.');
              } else {
                openEditMode();
              }
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full border border-[var(--os-glass-border)] bg-white/5 text-[var(--os-text)] hover:bg-white/10 transition-all text-xs font-medium group"
          >
            <Pencil size={14} className="group-hover:rotate-12 transition-transform" style={{ color: 'var(--os-primary)' }} />
            Edit content
          </button>
          
          <button
            onClick={() => exportPDF(selectedProjects as any, selectedRole, customRoleTitle)}
            disabled={isExporting}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-semibold transition-all disabled:opacity-50"
            style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
          >
            <Download size={14} className={isExporting ? 'animate-bounce' : ''} />
            {isExporting ? 'Compiling PDF...' : 'Download PDF'}
          </button>
          
          {/* Export Animation Text */}
          {exportingLines.length > 0 && (
            <div className="mt-3 bg-black/40 p-2 rounded border border-white/5 font-mono text-[9px] text-gray-400 space-y-1">
              {exportingLines.map((line, i) => (
                <div key={i} className="animate-pulse">{line}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Profile Summary */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--os-success)' }} />
          Profile summary
        </div>
        <div className="space-y-2.5">
          {profileSummary.map(({ label, value, colorVar }) => (
            <div key={label} className="flex items-center justify-between border-b border-[var(--os-glass-border)] pb-2 last:border-0 last:pb-0">
              <span className="text-[11px] text-[var(--os-muted)]">{label}</span>
              <span className="text-[11px] font-medium" style={{ color: colorVar }}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* System Summary — boot-log style */}
      <div className="glass-card p-4 mt-auto">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3">System summary</div>
        <div className="terminal-window rounded-xl p-2.5 font-mono text-[10px] space-y-1.5">
          {SYSTEM_SUMMARY_LINES.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between transition-all duration-300"
              style={{ opacity: logVisible[i] ? 1 : 0 }}
            >
              <span className="text-[var(--os-muted)]">&gt; {item.text}</span>
              <span
                className={item.status === 'Done' ? '' : 'animate-pulse'}
                style={{ color: item.status === 'Done' ? 'var(--os-success)' : 'var(--os-secondary)' }}
              >
                {item.status === 'Done' ? '[ok]' : '[ready]'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
