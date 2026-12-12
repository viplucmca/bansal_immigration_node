import type { ContentSection } from '@/lib/content';

export type KeyFactRow = { label: string; value: string };

export function findKeyFactsSection(sections: ContentSection[]): ContentSection | undefined {
  return sections.find((s) => s.kind === 'keyfacts');
}

export function parseKeyFactsRows(section: ContentSection | undefined): KeyFactRow[] {
  if (!section) return [];
  for (const b of section.blocks) {
    if (b.t === 'table' && b.rows?.length) {
      return b.rows
        .map((row) => ({
          label: (row[0] ?? '').trim(),
          value: (row[1] ?? '').trim(),
        }))
        .filter((r) => r.label && r.value);
    }
  }
  return [];
}

export function sectionsWithoutKeyFacts(sections: ContentSection[]): ContentSection[] {
  return sections.filter((s) => s.kind !== 'keyfacts');
}