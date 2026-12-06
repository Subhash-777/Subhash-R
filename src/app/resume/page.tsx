'use client';

import { useState } from 'react';
import { ResumeContent } from '@/components/resume/ResumeContent';
import { ProfileSidebar } from '@/components/resume/ProfileSidebar';
import { ResumeLeftSidebar } from '@/components/resume/ResumeLeftSidebar';
import { EditModeOverlay } from '@/components/resume/EditMode/EditModeOverlay';
import { useAppStore } from '@/store/app';
import { useExportPDF } from '@/hooks/useExportPDF';
import { PROJECT_BANK } from '@/data/projectBank';
import { Briefcase, Code, Microscope, Download } from 'lucide-react';

type ResumeMode = 'Recruiter' | 'Developer' | 'Researcher';

export default function ResumePage() {
  const [mode, setMode] = useState<ResumeMode>('Recruiter');
  const { selectedProjectIds, selectedRole, customRoleTitle, openEditMode } = useAppStore();
  const { exportPDF, isExporting } = useExportPDF();

  const selectedProjects = selectedProjectIds
    .map((id) => PROJECT_BANK.find((p) => p.id === id))
    .filter(Boolean) as typeof PROJECT_BANK;

  return (
    <>
      <div className="flex-1 h-full flex flex-col lg:flex-row overflow-hidden justify-center max-w-[112.5rem] mx-auto w-full">
        {/* Mobile Top Mode Switcher Bar (< lg) */}
        <div className="lg:hidden shrink-0 bg-[var(--os-glass-strong)] border-b border-[var(--os-glass-border)] p-3 flex flex-col gap-2 z-20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold" style={{ color: 'var(--os-primary)' }}>
              Resume view
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={openEditMode}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-[var(--os-text)]"
              >
                Edit
              </button>
              <button
                onClick={() => exportPDF(selectedProjects, selectedRole, customRoleTitle)}
                disabled={isExporting}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all active:scale-95 disabled:opacity-50"
                style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
              >
                <Download size={13} /> {isExporting ? 'Compiling...' : 'PDF'}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-black/25 p-1 rounded-full border border-[var(--os-glass-border)] w-full">
            {[
              { id: 'Recruiter' as const, Icon: Briefcase },
              { id: 'Developer' as const, Icon: Code },
              { id: 'Researcher' as const, Icon: Microscope },
            ].map(({ id, Icon }) => (
              <button
                key={id}
                onClick={() => setMode(id)}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-xs font-medium transition-all"
                style={
                  mode === id
                    ? { backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }
                    : { color: 'var(--os-muted)' }
                }
              >
                <Icon size={13} />
                <span>{id}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Left Sidebar — desktop only */}
        <div className="w-[18.75rem] border-r border-[var(--os-glass-border)] bg-[var(--os-glass)] backdrop-blur-xl flex-shrink-0 hidden xl:flex flex-col overflow-y-auto">
          <ResumeLeftSidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0 bg-[var(--os-glass)]/60 backdrop-blur-md overflow-y-auto relative z-10">
          <ResumeContent mode={mode} />
        </div>

        {/* Right Sidebar — desktop lg+ */}
        <div className="w-[21.25rem] border-l border-[var(--os-glass-border)] bg-[var(--os-glass)] backdrop-blur-xl flex-shrink-0 hidden lg:flex flex-col overflow-y-auto">
          <ProfileSidebar />
        </div>
      </div>

      <EditModeOverlay />
    </>
  );
}
