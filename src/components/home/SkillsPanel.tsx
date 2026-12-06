'use client';
import { SKILL_CATEGORIES } from '@/data/skills';
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiDocker,
  SiGit,
  SiFastapi,
  SiReact,
  SiNextdotjs,
  SiPostgresql,
  SiMongodb,
  SiNodedotjs,
  SiPytorch,
  SiMysql,
  SiSupabase,
  SiTailwindcss,
  SiVite,
  SiExpo,
  SiExpress,
  SiGraphql,
  SiOpencv,
  SiScikitlearn,
  SiHuggingface,
  SiMlflow,
  SiVercel,
  SiGithubactions,
} from 'react-icons/si';
import { FaLinux, FaDatabase } from 'react-icons/fa';

const ALL_SKILLS = SKILL_CATEGORIES.flatMap((cat) => cat.skills).slice(0, 18);

const SKILL_ICONS: Record<string, React.ReactNode> = {
  Python: <SiPython />,
  JavaScript: <SiJavascript />,
  TypeScript: <SiTypescript />,
  SQL: <FaDatabase />,
  Linux: <FaLinux />,
  'Next.js': <SiNextdotjs />,
  'Next.js 16': <SiNextdotjs />,
  React: <SiReact />,
  'React Native (Expo)': <SiExpo />,
  Vite: <SiVite />,
  'Tailwind CSS v4': <SiTailwindcss />,
  'Node.js': <SiNodedotjs />,
  'Express.js': <SiExpress />,
  FastAPI: <SiFastapi />,
  GraphQL: <SiGraphql />,
  PostgreSQL: <SiPostgresql />,
  Supabase: <SiSupabase />,
  MySQL: <SiMysql />,
  MongoDB: <SiMongodb />,
  Docker: <SiDocker />,
  'Docker Compose': <SiDocker />,
  'GitHub Actions': <SiGithubactions />,
  Vercel: <SiVercel />,
  Git: <SiGit />,
  PyTorch: <SiPytorch />,
  'scikit-learn': <SiScikitlearn />,
  OpenCV: <SiOpencv />,
  'Hugging Face': <SiHuggingface />,
  MLflow: <SiMlflow />,
};

export function SkillsPanel() {
  return (
    <div className="glass-card p-5 w-full flex flex-col flex-1 justify-between gap-4">
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="text-base font-bold text-[var(--os-text)]">Core stack</h2>
          <span className="text-[0.6875rem] text-[var(--os-muted)]">Repo-verified</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ALL_SKILLS.map((rawSkill, i) => {
            const label = rawSkill === 'Next.js 16/14' ? 'Next.js 16' : rawSkill;
            // Strictly 3-tone tertiary chip palette for top 6, neutral frosted pills for the rest
            let pillStyle: React.CSSProperties = {
              background: 'rgba(255, 255, 255, 0.06)',
              color: 'var(--os-text)',
              borderColor: 'var(--os-glass-border)',
            };
            if (i < 2) {
              pillStyle = {
                background: 'var(--os-chip-1)',
                color: 'var(--os-chip-1-fg)',
                borderColor: 'transparent',
              };
            } else if (i < 4) {
              pillStyle = {
                background: 'var(--os-chip-2)',
                color: 'var(--os-chip-2-fg)',
                borderColor: 'transparent',
              };
            } else if (i < 6) {
              pillStyle = {
                background: 'var(--os-chip-3)',
                color: 'var(--os-chip-3-fg)',
                borderColor: 'transparent',
              };
            }

            return (
              <span
                key={rawSkill}
                style={pillStyle}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.6875rem] font-medium border transition-transform hover:scale-[1.03]"
              >
                <span className="text-xs opacity-90">{SKILL_ICONS[label] || SKILL_ICONS[rawSkill]}</span>
                <span>{label}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Compact Language Mix Monitor */}
      <div className="pt-3 border-t border-[var(--os-glass-border)]">
        <div className="flex items-center justify-between text-[0.6875rem] text-[var(--os-muted)] mb-1.5">
          <span>Language mix across 26 repos</span>
          <span className="text-[var(--os-text)] font-medium">TS 55% · Py 30% · SQL/C 15%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden flex gap-0.5">
          <div className="h-full rounded-full" style={{ width: '55%', backgroundColor: 'var(--os-primary)' }} />
          <div className="h-full rounded-full" style={{ width: '30%', backgroundColor: 'var(--os-secondary)' }} />
          <div className="h-full rounded-full" style={{ width: '15%', backgroundColor: 'var(--os-tertiary)' }} />
        </div>
      </div>
    </div>
  );
}
