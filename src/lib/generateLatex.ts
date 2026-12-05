// src/lib/generateLatex.ts
// Generates complete LaTeX source from selected projects

import { ProjectBankEntry } from '@/data/projectBank';
import { RESUME_TEMPLATE } from './resumeTemplate';

function escapePlainLatex(str: string): string {
  // Don't double-escape sequences that are already LaTeX-escaped (like \% or \&)
  return str
    .replace(/(?<!\\)&/g, '\\&')
    .replace(/(?<!\\)%/g, '\\%')
    .replace(/(?<!\\)#/g, '\\#')
    .replace(/(?<!\\)\$/g, '\\$')
    .replace(/(?<!\\)_/g, '\\_')
    .replace(/(?<!\\)\^/g, '\\^{}')
    .replace(/(?<!\\)~/g, '\\~{}');
}

function escapeBulletLatex(str: string): string {
  // Preserve inline math segments like $\kappa$ or $\to$ while escaping special chars outside them
  return str
    .split(/(\$[^$]+\$)/g)
    .map((part, idx) => (idx % 2 === 1 ? part : escapePlainLatex(part)))
    .join('');
}

function formatProjectLatex(project: ProjectBankEntry): string {
  const items = project.bullets
    .map(b => `    \\resumeItem{${escapeBulletLatex(b)}}`)
    .join('\n');

  return `  \\resumeProjectHeading
    {\\textbf{${escapePlainLatex(project.title)}} \\\\
     \\small\\textit{${escapePlainLatex(project.stack)}}
     \\href{${project.githubUrl}}{\\, \\small[\\faGithub]}}{${escapePlainLatex(project.date)}}
  \\resumeItemListStart
${items}
  \\resumeItemListEnd`;
}

export function generateLatex(
  selectedProjects: ProjectBankEntry[],
  roleTitle: string
): string {
  const projectsLatex = selectedProjects.map(formatProjectLatex).join('\n\n');
  const titleLatex = roleTitle
    .split(' · ')
    .map(part => escapePlainLatex(part))
    .join(' \\ $\\cdot$ \\ ');

  return RESUME_TEMPLATE
    .replace('{{ROLE_TITLE_LINE}}', titleLatex)
    .replace('{{PROJECTS_CONTENT}}', projectsLatex);
}
