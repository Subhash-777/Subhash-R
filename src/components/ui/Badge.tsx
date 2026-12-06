export function Badge({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`text-[0.625rem] px-2.5 py-0.5 rounded-full font-medium ${className}`}
      style={{ background: 'var(--os-chip-1)', color: 'var(--os-chip-1-fg)' }}
    >
      {children}
    </span>
  );
}
