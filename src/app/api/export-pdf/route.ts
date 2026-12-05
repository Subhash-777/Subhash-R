import { NextResponse } from 'next/server';

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

async function compileWithTexlive(latex: string): Promise<ArrayBuffer> {
  const formData = new FormData();
  const blob = new Blob([latex], { type: 'text/plain' });
  formData.append('filecontents[]', blob, 'document.tex');
  formData.append('filename[]', 'document.tex');
  formData.append('engine', 'pdflatex');
  formData.append('return', 'pdf');

  const response = await fetch('https://texlive.net/cgi-bin/latexcgi', {
    method: 'POST',
    body: formData,
    headers: {
      'User-Agent': 'SubhashOS-Resume-Exporter/1.0',
    },
    signal: AbortSignal.timeout(45000),
  });

  if (!response.ok) {
    throw new Error(`TeX Live API returned ${response.status}: ${response.statusText}`);
  }

  return response.arrayBuffer();
}

function isPdfBuffer(buffer: ArrayBuffer): boolean {
  const arr = new Uint8Array(buffer);
  return arr.length > 4 && arr[0] === 0x25 && arr[1] === 0x50 && arr[2] === 0x44 && arr[3] === 0x46;
}

export async function POST(req: Request) {
  try {
    const { latex, filename } = await req.json();

    if (!latex || typeof latex !== 'string') {
      return NextResponse.json({ error: 'No LaTeX source provided' }, { status: 400 });
    }

    let pdfBuffer: ArrayBuffer;
    try {
      pdfBuffer = await compileWithTexlive(latex);
    } catch (firstErr) {
      // Single retry for transient network/upstream hiccups
      console.warn('Retrying TeX compilation after transient error:', firstErr);
      pdfBuffer = await compileWithTexlive(latex);
    }

    if (isPdfBuffer(pdfBuffer)) {
      const safeFilename = (typeof filename === 'string' && filename.trim() ? filename.trim() : 'Resume.pdf')
        .replace(/[^a-zA-Z0-9._-]/g, '_');
      const finalFilename = safeFilename.endsWith('.pdf') ? safeFilename : `${safeFilename}.pdf`;

      return new NextResponse(pdfBuffer, {
        status: 200,
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${finalFilename}"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    const text = new TextDecoder().decode(pdfBuffer);
    console.error('LaTeX compilation failed:', text.slice(-3000));
    return NextResponse.json(
      { error: 'LaTeX compilation failed. Ensure the LaTeX code is valid.', details: text.slice(-1000) },
      { status: 500 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    console.error('PDF generation error:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
