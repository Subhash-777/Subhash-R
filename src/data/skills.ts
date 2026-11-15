// src/data/skills.ts
// Repo-verified technical skills inventory (Part 5)

export interface SkillCategory {
  label: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    label: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'C', 'Linux'],
  },
  {
    label: 'Frontend',
    skills: ['Next.js 16/14', 'React', 'React Native (Expo)', 'Vite', 'Tailwind CSS v4', 'Zustand', 'Framer Motion'],
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'GraphQL', 'WebSockets', 'REST APIs', 'Edge Functions', 'JWT'],
  },
  {
    label: 'Databases & Cloud',
    skills: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB', 'Docker', 'Docker Compose', 'GitHub Actions', 'Vercel'],
  },
  {
    label: 'AI & Machine Learning',
    skills: ['PyTorch', 'Gemini API', 'ML Kit OCR', 'scikit-learn', 'OpenCV', 'Hugging Face', 'MLflow', 'faster-whisper'],
  },
];

export const ALL_SKILLS = SKILL_CATEGORIES.flatMap(c => c.skills);

export const INTERESTS = [
  { id: '01', label: 'Full Stack & Web' },
  { id: '02', label: 'Computer Vision' },
  { id: '03', label: 'AI Agents & LLMs' },
  { id: '04', label: 'Distributed Systems' },
  { id: '05', label: 'Mobile Engineering' },
  { id: '06', label: 'Open Source' },
];
