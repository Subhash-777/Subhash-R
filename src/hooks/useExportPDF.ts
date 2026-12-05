import { useState } from 'react';
import { generateLatex } from '@/lib/generateLatex';
import { ROLE_FILENAMES } from '@/data/projectBank';
import { ProjectBankEntry } from '@/data/projectBank';

export function useExportPDF() {
  const [isExporting, setIsExporting] = useState(false);
  const [exportingLines, setExportingLines] = useState<string[]>([]);

  const exportPDF = async (
    selectedProjects: ProjectBankEntry[],
    selectedRole: string,
    customRoleTitle: string
  ) => {
    setIsExporting(true);
    setExportingLines([]);
    const lines = [
      '> Building resume...',
      `> Injecting ${selectedProjects[0]?.title || 'Project 1'}...`,
      `> Injecting ${selectedProjects[1]?.title || 'Project 2'}...`,
      `> Injecting ${selectedProjects[2]?.title || 'Project 3'}...`,
      '> Preparing LaTeX source...',
      '> Compiling PDF via Cloud Engine...',
    ];

    for (let i = 0; i < lines.length; i++) {
      await new Promise(r => setTimeout(r, 250));
      setExportingLines(prev => [...prev, lines[i]]);
    }

    const latex = generateLatex(selectedProjects, customRoleTitle);
    const baseFilename = ROLE_FILENAMES[selectedRole] || 'SubhashR_Resume_2026.pdf';
    const filename = baseFilename.endsWith('.pdf') ? baseFilename : `${baseFilename}.pdf`;

    try {
      const response = await fetch('/api/export-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ latex, filename }),
      });

      if (!response.ok) {
        const errBody = await response.text().catch(() => '');
        throw new Error(`Failed to compile PDF (${response.status}): ${errBody}`);
      }

      const contentType = response.headers.get('content-type') || '';
      const arrayBuffer = await response.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const hasPdfMagic =
        bytes.length > 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;

      if (!contentType.includes('application/pdf') && !hasPdfMagic) {
        throw new Error('Server did not return a valid PDF document');
      }

      const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setExportingLines(prev => [...prev, `> Done. ${filename} downloaded successfully.`]);
    } catch (error) {
      console.error('PDF export failed:', error);
      setExportingLines(prev => [...prev, '> Error: PDF compilation failed. Fallback to .tex export...']);

      // Fallback to .tex download
      const texFilename = filename.replace(/\.pdf$/i, '.tex');
      const blob = new Blob([latex], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = texFilename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setExportingLines(prev => [...prev, `> Done. ${texFilename} downloaded as fallback.`]);
    }

    setTimeout(() => {
      setIsExporting(false);
      setExportingLines([]);
    }, 3000);
  };

  return { exportPDF, isExporting, exportingLines };
}
