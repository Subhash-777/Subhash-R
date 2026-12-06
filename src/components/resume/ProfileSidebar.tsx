'use client';
import { motion } from 'framer-motion';
import { ExternalLink, Check, Circle, Linkedin, Github, BookOpen, Mail, type LucideIcon } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/resume';
import { PROJECT_BANK, ROLE_COMBINATIONS, ROLE_TITLES } from '@/data/projectBank';
import { useAppStore } from '@/store/app';
import { calculateATSScore } from '@/lib/atsScorer';

export function ProfileSidebar() {
  const { selectedProjectIds, selectedRole, setSelectedRole, applySuggestedCombo, setCustomRoleTitle } = useAppStore();

  const selectedProjects = selectedProjectIds
    .map(id => PROJECT_BANK.find(p => p.id === id))
    .filter(Boolean) as typeof PROJECT_BANK;

  const atsResult = calculateATSScore(selectedProjects, selectedRole);

  const quickActions: { label: string; href: string; icon: LucideIcon }[] = [
    { label: 'View LinkedIn Profile', href: 'https://www.linkedin.com/in/subhash-r-b21137393/', icon: Linkedin },
    { label: 'View GitHub Profile', href: 'https://github.com/Subhash-777', icon: Github },
    { label: 'View IEEE Profile', href: 'https://ieeexplore.ieee.org', icon: BookOpen },
    { label: 'Email Me', href: `mailto:${PERSONAL_INFO.email}`, icon: Mail },
  ];


  const suggestedRoles = Object.keys(ROLE_COMBINATIONS)
    .filter(r => r !== selectedRole)
    .slice(0, 4);

  const handleRoleClick = (role: string) => {
    setSelectedRole(role);
    const combo = ROLE_COMBINATIONS[role];
    if (combo) {
      applySuggestedCombo(combo);
    }
    if (ROLE_TITLES[role]) {
      setCustomRoleTitle(ROLE_TITLES[role]);
    }
  };

  return (
    <div className="flex flex-col gap-4 h-full overflow-hidden p-4 pb-24">

      {/* ATS Score Widget */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3">ATS match score</div>
        {/* Score Bar */}
        <div className="relative h-2.5 bg-white/10 rounded-full overflow-hidden mb-2">
          <motion.div
            className="h-full rounded-full"
            style={{
              backgroundColor:
                atsResult.score >= 85 ? 'var(--os-success)' :
                atsResult.score >= 70 ? 'var(--os-primary)' :
                'var(--os-secondary)',
            }}
            initial={{ width: 0 }}
            animate={{ width: `${atsResult.score}%` }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        </div>
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-xl font-bold"
            style={{
              color:
                atsResult.score >= 85 ? 'var(--os-success)' :
                atsResult.score >= 70 ? 'var(--os-primary)' :
                'var(--os-secondary)',
            }}
          >
            {atsResult.score}%
          </span>
          <span
            className="text-xs font-medium"
            style={{
              color:
                atsResult.score >= 85 ? 'var(--os-success)' :
                atsResult.score >= 70 ? 'var(--os-primary)' :
                'var(--os-secondary)',
            }}
          >
            {atsResult.label}
          </span>
        </div>
        <div className="text-[0.6875rem] text-[var(--os-muted)] mb-2">{selectedRole}</div>
        {/* Matched Keywords */}
        <div className="space-y-1">
          {atsResult.matched.slice(0, 4).map(kw => (
            <div key={kw} className="flex items-center gap-1.5 text-[0.6875rem]">
              <Check size={11} style={{ color: 'var(--os-success)' }} />
              <span className="text-[var(--os-text)]">{kw} found</span>
            </div>
          ))}
          {atsResult.missing.slice(0, 2).map(kw => (
            <div key={kw} className="flex items-center gap-1.5 text-[0.6875rem]">
              <Circle size={10} style={{ color: 'var(--os-secondary)' }} />
              <span className="text-[var(--os-muted)]">{kw} missing</span>
            </div>
          ))}
        </div>
      </div>

      {/* Role Fit Badges */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3">Role fit</div>
        <div className="mb-2">
          <span
            className="inline-flex items-center gap-1.5 text-[0.6875rem] px-3 py-1 rounded-full font-semibold"
            style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
          >
            {selectedRole}
          </span>
        </div>
        <div className="text-[0.6875rem] text-[var(--os-muted)] mb-2">Suggested combos</div>
        <div className="flex flex-wrap gap-1.5">
          {suggestedRoles.map(role => (
            <button
              key={role}
              onClick={() => handleRoleClick(role)}
              className="text-[0.625rem] bg-white/5 text-[var(--os-muted)] hover:text-[var(--os-text)] hover:bg-white/10 border border-[var(--os-glass-border)] px-2.5 py-1 rounded-full transition-all"
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card p-4">
        <div className="text-xs font-semibold text-[var(--os-muted)] mb-3">Quick actions</div>
        <div className="space-y-1.5">
          {quickActions.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 py-1.5 px-2 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer"
            >
              <span
                className="w-7 h-7 rounded-lg border border-[var(--os-glass-border)] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}
              >
                <Icon size={13} />
              </span>
              <span className="text-xs text-[var(--os-muted)] group-hover:text-[var(--os-text)] transition-colors flex-1 truncate">
                {label}
              </span>
              <ExternalLink size={11} className="text-[var(--os-muted)] group-hover:text-[var(--os-primary)] transition-colors shrink-0" />
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}
