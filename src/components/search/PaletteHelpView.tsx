'use client';
// src/components/search/PaletteHelpView.tsx
// Renders the help command view with grouped commands, eggs, and shortcuts using cmdk

import { buildHelpSections } from '@/lib/search/helpIndex';
import { useMemo } from 'react';
import { Command } from 'cmdk';
import { Lightbulb } from 'lucide-react';
import { resolveHelpSectionIcon } from './SearchIcon';

export function PaletteHelpView() {
  const sections = useMemo(() => buildHelpSections(), []);

  return (
    <Command.List className="py-2">
      {sections.map((section) => {
        const SectionIcon = resolveHelpSectionIcon(section.title);
        return (
          <Command.Group
            key={section.title}
            heading={
              <div className="flex items-center gap-2 text-[var(--os-muted)]">
                <SectionIcon size={12} style={{ color: 'var(--os-primary)' }} />
                <span>{section.title}</span>
              </div>
            }
            className="[&:not(:last-child)]:mb-2 [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[0.6875rem] [&_[cmdk-group-heading]]:font-semibold"
          >
            {section.items.map((item, i) => (
              <Command.Item
                key={`${section.title}-${i}`}
                value={`help-${item.command}-${i}`}
                className="mx-2 rounded-xl flex items-center gap-3 px-2.5 py-1.5 text-xs aria-selected:bg-white/[0.06] transition-colors cursor-pointer outline-none"
              >
                <code
                  className="px-2 py-0.5 rounded-md text-[0.625rem] font-mono min-w-[106px] shrink-0"
                  style={{ background: 'var(--os-chip-1)', color: 'var(--os-primary)' }}
                >
                  {item.command}
                </code>
                <span className="text-[var(--os-muted)] flex-1 truncate text-[0.6875rem]">
                  {item.description}
                </span>
                {item.aliases && item.aliases.length > 0 && (
                  <span className="text-[0.625rem] text-[var(--os-muted)] font-mono truncate max-w-[130px] opacity-75">
                    {item.aliases.slice(0, 2).join(', ')}
                  </span>
                )}
              </Command.Item>
            ))}
          </Command.Group>
        );
      })}

      <div className="px-4 py-3 flex items-center justify-center gap-1.5 text-[0.6875rem] text-[var(--os-muted)]">
        <Lightbulb size={12} style={{ color: 'var(--os-secondary)' }} />
        <span>
          Prefix commands with <span style={{ color: 'var(--os-primary)' }}>&gt;</span> or ask AI by ending with <span style={{ color: 'var(--os-primary)' }}>?</span>
        </span>
      </div>
    </Command.List>
  );
}
