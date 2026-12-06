'use client';

type ResumeMode = 'Recruiter' | 'Developer' | 'Researcher';

export function ResumeModes({ mode, setMode }: { mode: ResumeMode, setMode: (m: ResumeMode) => void }) {
  return (
    <div className="flex gap-1 p-2 bg-black/20 rounded-lg border border-white/5">
      {(['Recruiter', 'Developer', 'Researcher'] as ResumeMode[]).map(m => (
        <button
          key={m}
          onClick={() => setMode(m)}
          className={`flex-1 py-1.5 rounded-md text-[0.625rem] font-medium transition-colors
            ${mode === m
              ? 'bg-[var(--os-primary)] text-[var(--os-on-primary)]'
              : 'text-[var(--os-muted)] hover:bg-white/10 hover:text-[var(--os-text)]'
            }`}
        >
          {m}
        </button>
      ))}
    </div>
  );
}
