'use client';
// src/components/search/PaletteResults.tsx
// Renders grouped search results inside the command palette using cmdk

import { Command } from 'cmdk';
import { CornerDownLeft } from 'lucide-react';
import { resolveSearchIcon } from './SearchIcon';
import type { SearchResult, SearchResultType } from '@/lib/search/types';

const TYPE_LABELS: Record<SearchResultType, string> = {
  navigation: 'Navigation',
  project: 'Projects',
  skill: 'Skills',
  research: 'Research',
  resume: 'Resume',
  command: 'Commands',
  'easter-egg': 'Easter Eggs',
  ai: 'AI',
};

const TYPE_ACCENT: Record<SearchResultType, { bg: string; color: string }> = {
  navigation: { bg: 'var(--os-chip-1)', color: 'var(--os-primary)' },
  project: { bg: 'var(--os-chip-3)', color: 'var(--os-tertiary)' },
  skill: { bg: 'var(--os-chip-3)', color: 'var(--os-tertiary)' },
  research: { bg: 'var(--os-chip-1)', color: 'var(--os-primary)' },
  resume: { bg: 'var(--os-chip-1)', color: 'var(--os-primary)' },
  command: { bg: 'var(--os-chip-2)', color: 'var(--os-secondary)' },
  'easter-egg': { bg: 'var(--os-chip-2)', color: 'var(--os-secondary)' },
  ai: { bg: 'var(--os-chip-1)', color: 'var(--os-primary)' },
};

const TYPE_ORDER: SearchResultType[] = [
  'navigation', 'command', 'easter-egg', 'project', 'skill', 'research', 'resume', 'ai',
];

interface Props {
  results: SearchResult[];
  onSelect: (result: SearchResult) => void;
  emptyQuery: boolean;
}

export function PaletteResults({ results, onSelect, emptyQuery }: Props) {
  const grouped = new Map<SearchResultType, SearchResult[]>();
  results.forEach((r) => {
    const type = r.item.type;
    if (!grouped.has(type)) grouped.set(type, []);
    grouped.get(type)!.push(r);
  });

  return (
    <Command.List className="py-1.5">
      <Command.Empty className="px-4 py-10 text-center text-[var(--os-muted)] text-sm">
        <div className="font-medium text-[var(--os-text)] mb-1">No matching results</div>
        <div className="text-xs text-[var(--os-muted)]">
          Try another keyword, prefix <span style={{ color: 'var(--os-primary)' }}>&gt;</span> for commands, or ask a question with <span style={{ color: 'var(--os-primary)' }}>?</span>
        </div>
      </Command.Empty>

      {emptyQuery && results.length > 0 && (
        <div className="px-4 pt-2 pb-1 text-[0.6875rem] text-[var(--os-muted)] font-medium">
          Quick jump
        </div>
      )}

      {TYPE_ORDER.map((type) => {
        const group = grouped.get(type);
        if (!group || group.length === 0) return null;
        const accent = TYPE_ACCENT[type];

        return (
          <Command.Group
            key={type}
            heading={!emptyQuery ? TYPE_LABELS[type] : undefined}
            className="[&:not(:last-child)]:mb-2 [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[0.6875rem] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--os-muted)]"
          >
            {group.map((result) => {
              const IconComp = resolveSearchIcon(result.item.id, result.item.type);

              return (
                <Command.Item
                  key={result.item.id}
                  value={`${result.item.id} ${result.item.title}`}
                  onSelect={() => onSelect(result)}
                  className="mx-2 rounded-xl flex items-center gap-3 px-2.5 py-2 text-left transition-colors outline-none cursor-pointer text-[var(--os-muted)] aria-selected:bg-white/[0.08] aria-selected:text-[var(--os-text)]"
                >
                  <span
                    className="w-8 h-8 rounded-xl border border-[var(--os-glass-border)] flex items-center justify-center shrink-0"
                    style={{ background: accent.bg, color: accent.color }}
                  >
                    <IconComp size={15} />
                  </span>
                  <div className="flex-1 min-w-0 pointer-events-none">
                    <div className="text-[0.8125rem] font-medium truncate text-[var(--os-text)]">
                      {result.item.title}
                    </div>
                    <div className="text-[0.6875rem] text-[var(--os-muted)] truncate mt-0.5">
                      {result.item.description}
                    </div>
                  </div>
                  <span
                    className="hidden sm:inline-flex items-center gap-1 text-[0.625rem] font-medium shrink-0 opacity-0 aria-selected:opacity-90 transition-opacity px-2 py-0.5 rounded-full border border-[var(--os-glass-border)]"
                    style={{ color: 'var(--os-primary)' }}
                  >
                    <CornerDownLeft size={10} />
                    Open
                  </span>
                </Command.Item>
              );
            })}
          </Command.Group>
        );
      })}
    </Command.List>
  );
}
