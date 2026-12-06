'use client';
import { useEffect, useRef, useState } from 'react';

const BIO_LINES = [
  "Hi, I'm Subhash.",
  'AI Engineer & full-stack builder.',
  'Crafting LLM agents, mobile apps,',
  'computer vision pipelines, and',
  'clean Linux workflows.',
];

const EASTER_EGG_RESPONSES: Record<string, string[]> = {
  ls: ['about.txt', 'skills.sh', 'projects/', 'research/', 'resume.pdf'],
  pwd: ['/home/subhash'],
  whoami: ['subhash — AI Engineer & Systems Builder'],
  help: ['Available: ls, pwd, whoami, date, uname'],
  date: [new Date().toDateString()],
  uname: ['SubhashOS v2.0 #1 SMP Wayland x86_64'],
};

export function TerminalBio() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [commandTyped, setCommandTyped] = useState('');
  const [userInput, setUserInput] = useState('');
  const [extraLines, setExtraLines] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cmd = '$ cat about.txt';
    let i = 0;
    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        setCommandTyped(cmd.slice(0, i + 1));
        i++;
        if (i >= cmd.length) {
          clearInterval(interval);
          let lineIdx = 0;
          const lineInterval = setInterval(() => {
            if (lineIdx < BIO_LINES.length) {
              setVisibleLines((prev) => [...prev, lineIdx]);
              lineIdx++;
            } else {
              clearInterval(lineInterval);
            }
          }, 110);
        }
      }, 36);
    }, 500);

    return () => clearTimeout(delay);
  }, []);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const cmd = userInput.trim().toLowerCase();
      const response = EASTER_EGG_RESPONSES[cmd];
      if (response) {
        setExtraLines((prev) => [...prev, `$ ${userInput}`, ...response]);
      } else if (cmd) {
        setExtraLines((prev) => [...prev, `$ ${userInput}`, `zsh: command not found: ${cmd}`]);
      }
      setUserInput('');
      setTimeout(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }, 50);
    }
  };

  return (
    <div className="glass-card terminal-window font-mono text-sm w-full flex flex-col shrink-0">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
        <span className="text-[0.6875rem] font-bold" style={{ color: 'var(--os-success)' }}>
          subhash@subhashOS ~
        </span>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
      </div>

      <div ref={scrollRef} className="p-4 space-y-0.5 text-slate-200 text-xs overflow-y-auto max-h-[175px]">
        {commandTyped && (
          <div className="font-bold flex gap-1.5">
            <span style={{ color: 'var(--os-success)' }}>$</span>
            <span>{commandTyped.replace('$ ', '')}</span>
          </div>
        )}

        {BIO_LINES.map((line, i) => (
          <div
            key={i}
            className="transition-all duration-150"
            style={{ opacity: visibleLines.includes(i) ? 1 : 0 }}
          >
            {line.includes('Subhash') ? (
              <span>
                {line.replace('Subhash.', '')}
                <span className="font-bold" style={{ color: 'var(--os-primary)' }}>
                  Subhash.
                </span>
              </span>
            ) : (
              line
            )}
          </div>
        ))}

        {extraLines.map((line, i) => (
          <div
            key={`extra-${i}`}
            className={line.startsWith('$') ? 'mt-1 font-semibold' : 'text-slate-300'}
            style={line.startsWith('$') ? { color: 'var(--os-primary)' } : undefined}
          >
            {line}
          </div>
        ))}

        {visibleLines.length === BIO_LINES.length && (
          <div className="flex items-center mt-2" onClick={() => inputRef.current?.focus()}>
            <span className="font-bold shrink-0" style={{ color: 'var(--os-success)' }}>
              $
            </span>
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={handleCommand}
              className="w-full bg-transparent outline-none text-slate-200 ml-2 text-xs"
              aria-label="Terminal input"
            />
          </div>
        )}
      </div>
    </div>
  );
}
