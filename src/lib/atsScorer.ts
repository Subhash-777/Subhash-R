// src/lib/atsScorer.ts
// ATS keyword lists and scoring algorithm aligned to v3 repo-verified strategy
import { ProjectBankEntry } from '@/data/projectBank';

const ROLE_KEYWORDS: Record<string, string[]> = {
  'Full Stack Developer': [
    'Next.js', 'TypeScript', 'React Native', 'Expo', 'Supabase', 'PostgreSQL',
    'Row-Level Security', 'Edge Functions', 'Tailwind CSS', 'REST API', 'GraphQL',
    'Gemini', 'full-stack', 'Zustand', 'GitHub Actions', 'Node.js', 'Express.js',
    'FastAPI', 'OAuth', 'JWT', 'payment gateway', 'CI/CD', 'Docker Compose',
  ],
  'Full Stack (Current Live)': [
    'Next.js', 'TypeScript', 'React Native', 'Expo', 'Supabase', 'PostgreSQL',
    'Row-Level Security', 'Edge Functions', 'Tailwind CSS', 'REST API', 'GraphQL',
    'Gemini', 'full-stack', 'Zustand', 'GitHub Actions', 'OAuth', 'JWT',
    'payment gateway', 'LLM tool calling', 'OCR',
  ],
  'Backend Engineer': [
    'Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'MySQL', 'MongoDB',
    'Connection Pooling', 'Socket.IO', 'WebSockets', 'JWT', 'REST API',
    'Docker Compose', 'Nginx', 'GraphQL', 'FastAPI', 'Apache Kafka',
    'Spark Structured Streaming', 'ETL / sync pipeline', 'Edge Functions',
  ],
  'Frontend Engineer': [
    'Next.js', 'React', 'TypeScript', 'Vite', 'SSR Pre-rendering', 'Tailwind CSS',
    'Zustand', 'Framer Motion', 'Zod', 'GitHub Actions', 'WCAG Accessibility',
    'React Native', 'full-stack', 'e-commerce',
  ],
  'Data Engineer': [
    'Apache Kafka', 'Apache Spark', 'Structured Streaming', 'Spark MLlib',
    'MongoDB', 'PostgreSQL', 'Supabase', 'GraphQL', 'ETL / sync pipeline',
    'cron', 'Web Scraping', 'Playwright', 'Python', 'Streamlit',
  ],
  'AI/ML Engineer': [
    'PyTorch', 'Gemini', 'LLM tool calling', 'function calling', 'text-to-sql',
    'ML Kit', 'OCR', 'scikit-learn', 'RoBERTa', 'WavLM', 'EfficientNet',
    'Multimodal Fusion', 'MELD', 'MLflow', 'DVC', 'faster-whisper',
  ],
  'NLP / LLM Engineer': [
    'Gemini', 'LLM tool calling', 'function calling', 'text-to-sql', 'NLP',
    'RoBERTa', 'WavLM', 'MELD', 'FastAPI', 'WebSockets', 'faster-whisper',
    'Librosa', 'Speech Emotion Recognition', 'PyTorch', 'MLflow',
  ],
  'Computer Vision Engineer': [
    'Computer Vision', 'PyTorch', 'Multispectral Fusion', 'Swin Transformer',
    'ResNet50', 'FPN', 'KAIST Benchmark', 'LAMR', 'Hyperspectral Imaging',
    'LiteNet', 'Spectral Attention', 'Grad-CAM', 'EfficientNet', 'scikit-learn',
  ],
  'Robotics / Autonomous Systems': [
    'robot localization', 'ROS 2', 'sensor fusion', 'memory networks',
    'PyTorch', 'LiDAR', 'IMU', 'state estimation', 'robotics',
    'anomaly detection', 'fault detection', 'LSTM',
  ],
  'Research Internship': [
    'PyTorch', 'Lyapunov Stability', 'Adversarial Robustness', 'PreAct-ResNet',
    'pytest', 'Multispectral Fusion', 'Swin Transformer', 'KAIST Benchmark',
    'LAMR', 'Multimodal Fusion', 'RoBERTa', 'WavLM', 'MELD',
  ],
  'Mobile / Cross-Platform': [
    'React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL',
    'Row-Level Security', 'Edge Functions', 'ML Kit', 'OCR', 'Gemini',
    'GitHub Actions', 'mobile development', 'full-stack', 'accessibility', 'WCAG',
  ],
  'SaaS / Product Startup': [
    'Next.js', 'App Router', 'TypeScript', 'Tailwind CSS', 'Supabase',
    'PostgreSQL', 'Row-Level Security', 'Paytm', 'Zustand', 'admin dashboard',
    'e-commerce', 'React Native', 'Expo', 'Gemini', 'full-stack',
  ],
  'General / Cold Apply': [
    'Next.js', 'TypeScript', 'React Native', 'Supabase', 'PostgreSQL',
    'Edge Functions', 'REST API', 'PyTorch', 'Gemini', 'Docker Compose',
    'full-stack', 'GitHub Actions', 'Node.js',
  ],
};

export function calculateATSScore(
  selectedProjects: ProjectBankEntry[],
  role: string
): {
  score: number;
  matched: string[];
  missing: string[];
  label: 'Excellent Match' | 'Good Match' | 'Consider Swapping';
} {
  const keywords = ROLE_KEYWORDS[role] ?? ROLE_KEYWORDS['General / Cold Apply'] ?? [];
  if (keywords.length === 0) return { score: 0, matched: [], missing: [], label: 'Consider Swapping' };

  const allProjectKeywords = new Set(
    selectedProjects.flatMap(p => p.atsKeywords.map(k => k.toLowerCase()))
  );

  const matched = keywords.filter(k => allProjectKeywords.has(k.toLowerCase()));
  const missing = keywords.filter(k => !allProjectKeywords.has(k.toLowerCase())).slice(0, 5);
  const score = Math.round((matched.length / keywords.length) * 100);

  const label =
    score >= 85 ? 'Excellent Match' :
    score >= 70 ? 'Good Match' :
    'Consider Swapping';

  return { score, matched, missing, label };
}
