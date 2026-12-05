export function TerminalText({ prefix = '$', children, className = '' }: { prefix?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`font-mono text-xs flex items-start ${className}`}>
      {prefix && <span className="mr-2 font-bold" style={{ color: 'var(--os-primary)' }}>{prefix}</span>}
      <span className="text-[var(--os-text)]">{children}</span>
    </div>
  );
}
