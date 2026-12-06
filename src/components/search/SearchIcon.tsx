'use client';
import {
  Home,
  FolderGit2,
  FlaskConical,
  FileText,
  Mail,
  Download,
  HelpCircle,
  Keyboard,
  Trophy,
  Eraser,
  User,
  FolderLock,
  Terminal,
  Activity,
  ShieldCheck,
  Lock,
  Compass,
  Image as ImageIcon,
  Gauge,
  MoonStar,
  Swords,
  Crosshair,
  Film,
  Sparkles,
  Play,
  Pause,
  SkipForward,
  Code2,
  Cpu,
  BookOpen,
  GraduationCap,
  Wrench,
  Music,
  Eye,
  SlidersHorizontal,
  Anchor,
  Skull,
  Bomb,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { SearchResultType } from '@/lib/search/types';

const ID_ICON_MAP: Record<string, LucideIcon> = {
  home: Home,
  'nav-home': Home,
  projects: FolderGit2,
  'nav-projects': FolderGit2,
  research: FlaskConical,
  'nav-research': FlaskConical,
  resume: FileText,
  'nav-resume': FileText,
  contact: Mail,
  'nav-contact': Mail,
  'download-resume': Download,
  help: HelpCircle,
  shortcuts: Keyboard,
  achievements: Trophy,
  clear: Eraser,
  whoami: User,
  'ls-secrets': FolderLock,
  vim: Terminal,
  telemetry: Activity,
  'sudo-hire': ShieldCheck,
  lock: Lock,
  '404': Compass,
  wallpapers: ImageIcon,
  'theme-pitlane': Gauge,
  'theme-moonlit': MoonStar,
  'theme-grandline': Compass,
  'theme-seireitei': Swords,
  'theme-tactical': Crosshair,
  'theme-cinema': Film,
  play: Play,
  pause: Pause,
  'next-track': SkipForward,
  noir: Film,
  binks: Anchor,
  'return-by-death': Skull,
  satella: MoonStar,
  gear5: Zap,
  subhashos: Sparkles,
  konami: Sparkles,
  matrix: Terminal,
  ping: Activity,
  'sudo-rm': Bomb,
  'resume-education': GraduationCap,
  'resume-about': User,
};

const TYPE_ICON_MAP: Record<SearchResultType, LucideIcon> = {
  navigation: Compass,
  project: Code2,
  skill: Cpu,
  research: BookOpen,
  resume: FileText,
  command: Terminal,
  'easter-egg': Sparkles,
  ai: Sparkles,
};

const HELP_ICON_MAP: Record<string, LucideIcon> = {
  Navigation: Compass,
  Utility: Wrench,
  Media: Music,
  'System / Terminal': Terminal,
  'Easter Eggs': Sparkles,
  'Hidden Easter Eggs': Eye,
  'Keyboard Shortcuts': Keyboard,
  'Input Modes': SlidersHorizontal,
};

export function resolveSearchIcon(id: string, type: SearchResultType): LucideIcon {
  const cleanId = id.replace(/^cmd-/, '');
  if (ID_ICON_MAP[cleanId]) return ID_ICON_MAP[cleanId];
  if (cleanId.startsWith('bank-') || cleanId.startsWith('project-')) return Code2;
  if (cleanId.startsWith('skill-')) return Cpu;
  if (cleanId.startsWith('research-')) return BookOpen;
  if (cleanId.startsWith('resume-achievement')) return Trophy;
  return TYPE_ICON_MAP[type] || Sparkles;
}

export function resolveHelpSectionIcon(title: string): LucideIcon {
  return HELP_ICON_MAP[title] || HelpCircle;
}
