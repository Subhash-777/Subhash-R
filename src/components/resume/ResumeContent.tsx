'use client';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Github, Globe, Linkedin, Code2, Award, ExternalLink } from 'lucide-react';
import { PROJECT_BANK } from '@/data/projectBank';
import { EDUCATION } from '@/data/resume';
import { useAppStore } from '@/store/app';
import { calculateATSScore } from '@/lib/atsScorer';

type ResumeMode = 'Recruiter' | 'Developer' | 'Researcher';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
};

const SectionHeader = ({ label }: { label: string }) => (
  <div className="flex items-center gap-4 mb-4">
    <h2 className="text-xl font-bold text-[var(--os-text)] tracking-tight">{label}</h2>
    <div
      className="flex-1 h-[1px]"
      style={{ background: 'linear-gradient(90deg, var(--os-primary), transparent)' }}
    />
  </div>
);

const SKILLS = [
  { label: 'Languages', items: 'TypeScript · JavaScript · Python · SQL · C' },
  { label: 'Frontend', items: 'Next.js 16 (App Router) · React · React Native (Expo) · Vite · Tailwind CSS v4 · Zustand · Framer Motion' },
  { label: 'Backend', items: 'Node.js · Express.js · FastAPI · REST APIs · WebSockets (Socket.IO) · GraphQL · Edge Functions · JWT' },
  { label: 'Databases & Storage', items: 'PostgreSQL (Supabase) · MySQL · MongoDB · Supabase Storage · pg_trgm' },
  { label: 'DevOps & Tools', items: 'Docker · Docker Compose · Git · GitHub Actions (CI/CD, Cron) · Nginx · Linux · Vercel · MLflow · DVC' },
  { label: 'AI, ML & Perception', items: 'PyTorch · Gemini API (Tool-Calling) · ML Kit OCR · scikit-learn · OpenCV · RoBERTa · WavLM · Librosa' },
];

const PUBLICATIONS = [
  {
    tag: 'C.1',
    title: 'QR Code Encryption Using LU Decomposition and PCA',
    venue: 'IConSCEPT 2024, IEEE',
    award: 'Best Research Paper Award',
    doi: '10.1109/IConSCEPT61884.2024.10627798',
    doiUrl: 'https://doi.org/10.1109/IConSCEPT61884.2024.10627798',
  },
  {
    tag: 'C.2',
    title: 'GAM Oversampling and GMM-Based Resampling for Imbalanced Credit Data Classification',
    venue: 'IEEE InC 2025',
    doi: '10.1109/InC465408.2025.11256257',
    doiUrl: 'https://doi.org/10.1109/InC465408.2025.11256257',
  },
];

const ACHIEVEMENTS = [
  {
    title: 'Best Research Paper Award',
    event: 'IConSCEPT 2024, IEEE International Conference, NIT-PY, India',
    year: '2024',
    bullet: 'Awarded for original cryptographic research on QR code encryption using LU decomposition and PCA.',
  },
  {
    title: '2nd Place — Coders of the Black Pearl',
    event: 'Neuroinx Club (KVB), Amrita Vishwa Vidyapeetham',
    year: '2024',
    bullet: 'Secured 2nd place in a university-wide algorithmic coding and competitive problem-solving contest.',
  },
  {
    title: 'Finalist — Shaastra Robosoccer',
    event: 'Shaastra 2025, IIT Madras',
    year: 'Jan 2025',
    bullet: 'Placed among the finalist teams at IIT Madras Shaastra, engineering autonomous navigation and real-time tracking.',
  },
];

const CERTIFICATIONS = [
  'ML, Data Science & AI Engineering with Python — Udemy',
  'TensorFlow Deep Learning Bootcamp — Udemy',
  'Machine Learning Certification — Corizo (Jul 2024)',
  'IEEE Member, ID: 100981642 (Jan 2025 – Present)',
];

export function ResumeContent({ mode }: { mode: ResumeMode }) {
  const { selectedProjectIds, selectedRole, customRoleTitle } = useAppStore();
  const selectedProjects = selectedProjectIds
    .map(id => PROJECT_BANK.find(p => p.id === id))
    .filter(Boolean) as typeof PROJECT_BANK;

  return (
    <motion.div
      key={mode}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6 p-6 md:p-10 pb-24 md:pb-10 overflow-y-auto h-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] max-w-4xl mx-auto"
    >
      {/* ── Header ── */}
      <motion.div variants={itemVariants} className="flex flex-col items-center text-center mb-4">
        <h1 className="text-4xl font-bold text-[var(--os-text)] mb-2 tracking-tight">
          Subhash R
        </h1>
        <div className="text-sm font-medium mb-4" style={{ color: 'var(--os-primary)' }}>
          {customRoleTitle || selectedRole}
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 text-[0.8125rem] text-[var(--os-muted)] mb-6">
          <span className="flex items-center gap-1.5"><MapPin size={14} style={{ color: 'var(--os-primary)' }} />Chennai, India</span>
          <a href="tel:+919962187680" className="flex items-center gap-1.5 hover:text-[var(--os-text)] transition-colors">
            <Phone size={14} style={{ color: 'var(--os-primary)' }} />+91 9962187680
          </a>
          <a href="mailto:subhashravichandran7432@gmail.com" className="flex items-center gap-1.5 hover:text-[var(--os-text)] transition-colors">
            <Mail size={14} style={{ color: 'var(--os-primary)' }} />Email
          </a>
        </div>
        
        <div className="flex flex-wrap justify-center gap-3 text-[0.8125rem] font-medium">
          {[
            { label: 'Portfolio', url: 'https://subhash-r.vercel.app', icon: Globe },
            { label: 'GitHub', url: 'https://github.com/Subhash-777', icon: Github },
            { label: 'LinkedIn', url: 'https://www.linkedin.com/in/subhash-r-b21137393/', icon: Linkedin },
            { label: 'LeetCode', url: 'https://leetcode.com/Subhash-777/', icon: Code2 },
          ].map(({ label, url, icon: Icon }) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-white/5 border border-[var(--os-glass-border)] hover:bg-white/10 text-[var(--os-text)] transition-all flex items-center gap-1.5">
              <Icon size={13} style={{ color: 'var(--os-primary)' }} />{label}
            </a>
          ))}
        </div>
      </motion.div>

      {/* ── Education ── */}
      <motion.div variants={itemVariants} className="relative group">
        <SectionHeader label="Education" />
        <div className="flex items-start justify-between flex-wrap gap-2 mt-4">
          <div>
            <div className="text-lg font-bold text-[var(--os-text)] tracking-tight">{EDUCATION[0].institution}</div>
            <div className="text-sm text-[var(--os-muted)] mt-1">
              {EDUCATION[0].degree} <span style={{ color: 'var(--os-primary)' }} className="mx-2">•</span> <span className="text-[var(--os-text)] font-medium">CGPA: {EDUCATION[0].gpa}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-sm text-[var(--os-muted)]">Chennai, India</span>
            <br/>
            <span className="text-xs text-[var(--os-muted)] font-medium tracking-wide">Aug 2023 – May 2027</span>
          </div>
        </div>
        <div className="mt-3 text-[0.8125rem] text-[var(--os-muted)] leading-relaxed">
          <strong className="text-[var(--os-text)]">Relevant Coursework:</strong> Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Machine Learning
        </div>
      </motion.div>

      {/* ── Technical Skills ── */}
      <motion.div variants={itemVariants} className="relative group mt-6">
        <div className="absolute -inset-x-4 -inset-y-4 bg-white/[0.01] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <SectionHeader label="Technical Skills" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {SKILLS.map(s => (
            <div key={s.label} className="bg-white/5 border border-[var(--os-glass-border)] p-4 rounded-2xl">
              <div className="text-sm font-bold text-[var(--os-text)] mb-2">{s.label}</div>
              <div className="flex flex-wrap gap-1.5">
                {s.items.split(' · ').map(item => (
                  <span key={item} className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-[var(--os-glass-border)] text-[var(--os-text)] font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Projects ── */}
      <motion.div variants={itemVariants} className="relative group mt-6">
        <SectionHeader label="Featured Projects" />
        <div className="mt-4 space-y-6">
          {selectedProjects.map(proj => (
            <div key={proj.id} className="group/proj relative">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <div className="text-lg font-bold text-[var(--os-text)] flex items-center gap-3">
                    {proj.title}
                    <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="opacity-0 group-hover/proj:opacity-100 text-[var(--os-muted)] hover:text-[var(--os-primary)] transition-all">
                      <Github size={16} />
                    </a>
                  </div>
                  <div className="text-xs font-medium mt-1 mb-3" style={{ color: 'var(--os-primary)' }}>{proj.stack.replace(/, /g, ' · ')}</div>
                </div>
                <div className="text-xs text-[var(--os-muted)] font-medium tracking-wide flex-shrink-0 mt-1">{proj.date}</div>
              </div>
              <ul className="space-y-2 pl-4 border-l-2 border-[var(--os-glass-border)] transition-colors">
                {proj.bullets.map((bullet, i) => (
                  <li key={i} className="text-[0.8125rem] text-[var(--os-text)] leading-relaxed relative before:content-[''] before:absolute before:-left-[21px] before:top-2 before:w-1.5 before:h-1.5 before:bg-[var(--os-primary)] before:rounded-full">
                    {bullet
                      .replace(/\$\\to\$/g, ' → ')
                      .replace(/\$\\kappa\$/g, 'κ')
                      .replace(/\\texttt\{([^}]*)\}/g, '$1')
                      .replace(/\\%/g, '%')
                      .replace(/\\_/g, '_')
                      .replace(/\\&/g, '&')
                      .replace(/\\\\/g, '')}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Publications ── */}
      <motion.div variants={itemVariants} className="relative group mt-6">
        <SectionHeader label="Publications & Research" />
        <div className="mt-4 space-y-4">
          {PUBLICATIONS.map(pub => (
            <div key={pub.tag} className="bg-white/5 border border-[var(--os-glass-border)] p-4 rounded-2xl flex gap-4">
              <div
                className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs"
                style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}
              >
                {pub.tag}
              </div>
              <div>
                <div className="text-sm font-bold text-[var(--os-text)] leading-snug">{pub.title}</div>
                <div className="text-[0.8125rem] text-[var(--os-muted)] mt-1">
                  {pub.venue}
                  {pub.award && (
                    <span
                      className="inline-flex items-center gap-1 font-medium ml-2 px-2 py-0.5 rounded-full text-[0.6875rem]"
                      style={{ background: 'var(--os-chip-2)', color: 'var(--os-secondary)' }}
                    >
                      <Award size={11} />
                      {pub.award}
                    </span>
                  )}
                </div>
                <a href={pub.doiUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[0.6875rem] hover:underline mt-2"
                  style={{ color: 'var(--os-primary)' }}>
                  <ExternalLink size={10} /> DOI: {pub.doi}
                </a>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Achievements ── */}
      <motion.div variants={itemVariants} className="relative group mt-6">
        <SectionHeader label="Achievements" />
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((a, i) => (
            <div key={i} className="p-4 rounded-2xl border border-[var(--os-glass-border)] bg-white/5 hover:bg-white/[0.07] transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div className="text-sm font-bold text-[var(--os-text)]">{a.title}</div>
                <div className="text-xs text-[var(--os-muted)]">{a.year}</div>
              </div>
              <div className="text-[0.6875rem] mb-2 font-medium" style={{ color: 'var(--os-primary)' }}>{a.event}</div>
              <div className="text-[0.8125rem] text-[var(--os-muted)] leading-relaxed">{a.bullet}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Certifications & Memberships ── */}
      <motion.div variants={itemVariants} className="relative group mt-6 mb-10">
        <SectionHeader label="Certifications" />
        <div className="mt-4 flex flex-wrap gap-2">
          {CERTIFICATIONS.map((cert, i) => (
            <div key={i} className="px-3 py-2 rounded-xl bg-white/5 text-[0.8125rem] text-[var(--os-text)] border border-[var(--os-glass-border)]">
              {cert}
            </div>
          ))}
          <a href="https://drive.google.com/drive/folders/1bT21k_daffiNjxOZ8LUu7qmINlcJuSgU?usp=drive_link"
            target="_blank" rel="noopener noreferrer" 
            className="px-3 py-2 rounded-xl text-[0.8125rem] font-medium transition-colors flex items-center gap-1.5"
            style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}>
            View All Credentials <ExternalLink size={12} />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
