'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { SuccessStoryRecord } from '@/lib/db';

type SortKey = 'new' | 'old' | 'az';
type IconKey = 'award' | 'briefcase' | 'graduation' | 'shield' | 'flag' | 'trophy' | 'user';

interface SuccessStoriesClientProps {
  initialStories: SuccessStoryRecord[];
}

const SORT_LABELS: Record<SortKey, string> = {
  new: 'most recent',
  old: 'oldest first',
  az: 'alphabetical (A-Z)',
};

function normalizeImageSrc(src?: string | null): string | null {
  if (!src || typeof src !== 'string') return null;
  const trimmed = src.trim();
  if (!trimmed) return null;
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:')
  ) {
    return trimmed;
  }
  return `/${trimmed}`;
}

function parseStoryDate(dateVal?: string | Date | null): number {
  if (!dateVal) return 0;
  if (dateVal instanceof Date) {
    const t = dateVal.getTime();
    return Number.isNaN(t) ? 0 : t;
  }
  const dateStr = String(dateVal).trim();
  if (!dateStr) return 0;
  const parsed = Date.parse(dateStr);
  if (!Number.isNaN(parsed)) return parsed;
  const parts = dateStr.split(/\s+/);
  if (parts.length === 2) {
    const p = Date.parse(`${parts[0]} 1, ${parts[1]}`);
    if (!Number.isNaN(p)) return p;
  }
  return 0;
}

function getDisplayYear(story: SuccessStoryRecord): string {
  const raw: unknown = story.date ?? story.created_at ?? '';
  if (raw instanceof Date) {
    return Number.isNaN(raw.getTime()) ? '2025' : String(raw.getFullYear());
  }
  const source = String(raw);
  const match = source.match(/\b(20\d\d)\b/);
  return match ? match[1] : '2025';
}

function getInitials(name?: string | null): string {
  if (!name || typeof name !== 'string') return 'BI';
  const cleaned = name
    .replace(/\b(mr|mrs|ms|miss|dr)\.?\b/gi, ' ')
    .trim();
  const words = (cleaned || name).split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  if (words.length === 1 && words[0].length > 0) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return 'BI';
}

function getStoryIcon(visaType?: string | null, index = 0): IconKey {
  const v = (visaType || '').toLowerCase();
  if (v.includes('citizen')) return 'trophy';
  if (v.includes('student')) return 'graduation';
  if (v.includes('skilled')) return 'award';
  if (v.includes('permanent') || v.includes('pr')) return 'briefcase';
  const cycle: IconKey[] = ['award', 'briefcase', 'graduation', 'shield', 'flag', 'trophy', 'user'];
  return cycle[index % cycle.length];
}

function StoryIcon({ icon }: { icon: IconKey }) {
  switch (icon) {
    case 'award':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg viewBox="0 0 24 24">
          <rect width="20" height="14" x="2" y="7" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case 'graduation':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'flag':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <path d="M4 22v-7" />
        </svg>
      );
    case 'trophy':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
      );
    case 'user':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
  }
}

export default function SuccessStoriesClient({ initialStories }: SuccessStoriesClientProps) {
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('new');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    for (const story of initialStories) {
      const cat = story.visa_type?.trim();
      if (cat) {
        counts.set(cat, (counts.get(cat) || 0) + 1);
      }
    }
    const dynamicCats = Array.from(counts.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([label, count]) => ({
        key: label.toLowerCase(),
        label,
        count,
      }));

    return [
      { key: 'all', label: 'All Visa Types', count: initialStories.length },
      ...dynamicCats,
    ];
  }, [initialStories]);

  const visibleStories = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = initialStories.filter((story) => {
      if (category !== 'all') {
        const storyCat = (story.visa_type || '').trim().toLowerCase();
        if (storyCat !== category) return false;
      }
      if (!q) return true;
      const haystack = `${story.title} ${story.excerpt || ''} ${story.client_name || ''} ${story.visa_type || ''} ${story.date || ''}`.toLowerCase();
      return haystack.includes(q);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'az') {
        return (a.title || '').localeCompare(b.title || '');
      }
      const dateA = parseStoryDate(a.success_date || a.date || a.created_at);
      const dateB = parseStoryDate(b.success_date || b.date || b.created_at);
      if (dateA !== dateB) {
        return sortBy === 'old' ? dateA - dateB : dateB - dateA;
      }
      const createdA = parseStoryDate(a.created_at);
      const createdB = parseStoryDate(b.created_at);
      if (createdA !== createdB) {
        return sortBy === 'old' ? createdA - createdB : createdB - createdA;
      }
      return sortBy === 'old' ? (a.id ?? 0) - (b.id ?? 0) : (b.id ?? 0) - (a.id ?? 0);
    });
  }, [initialStories, category, query, sortBy]);

  const variants: ('b1' | 'b2' | 'b3')[] = ['b1', 'b2', 'b3'];

  return (
    <>
      <div className="x-tools">
        <div
          className="x-filter"
          role="group"
          aria-label="Filter stories by visa type"
        >
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={category === f.key}
              onClick={() => setCategory(f.key)}
            >
              {f.label}
              <span className="ct">{f.count}</span>
            </button>
          ))}
        </div>

        <label className="x-search">
          <span className="i s20" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <input
            id="x-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search success stories"
            aria-label="Search success stories"
          />
        </label>

        <label className="x-sort">
          <span className="sr">Sort stories</span>
          <select
            id="x-sort"
            aria-label="Sort stories"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
          >
            <option value="new">Most Recent First</option>
            <option value="old">Oldest First</option>
            <option value="az">Alphabetical (A-Z)</option>
          </select>
        </label>
      </div>

      <div className="x-resultbar">
        <span id="x-count" aria-live="polite">
          Showing <strong>{visibleStories.length}</strong> of {initialStories.length} success stories
        </span>
        <span>Ordered by: {SORT_LABELS[sortBy]}</span>
      </div>

      {visibleStories.length > 0 ? (
        <div className="grid g3" id="x-grid">
          {visibleStories.map((story, idx) => {
            const variant = variants[idx % variants.length];
            const icon = getStoryIcon(story.visa_type, idx);
            const year = getDisplayYear(story);
            const label = `${story.visa_type || 'Visa Success'} \u00b7 ${story.date || year}`;
            const initials = getInitials(story.client_name);
            const storyKey = String(story.id ?? story.slug ?? idx);
            const imgSrc = normalizeImageSrc(story.image);
            const hasImage = Boolean(imgSrc) && !brokenImages[storyKey];

            return (
              <article key={storyKey} className="card x-ss">
                <div className={`x-th ${variant}${hasImage ? ' has-img' : ''}`}>
                  {hasImage ? (
                    <img
                      src={imgSrc!}
                      alt={story.image_alt || story.title || 'Success Story'}
                      className="x-th-img"
                      loading="lazy"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [storyKey]: true }))
                      }
                    />
                  ) : (
                    <span className="i" aria-hidden="true">
                      <StoryIcon icon={icon} />
                    </span>
                  )}
                  <span className="lbl">{label}</span>
                </div>
                <div className="body">
                  <h3>
                    <Link href={`/success-stories/${story.slug}`}>{story.title}</Link>
                  </h3>
                  {story.excerpt ? <p>{story.excerpt}</p> : null}
                  {story.client_name ? (
                    <div className="who">
                      <span className="av">{initials}</span>
                      <span>
                        <strong>{story.client_name}</strong>
                      </span>
                    </div>
                  ) : null}
                  <Link className="tlink" href={`/success-stories/${story.slug}`}>
                    Read story{' '}
                    <span className="i s16" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="x-empty" id="x-empty">
          No stories match your search. Try a different word or clear the filter.
        </div>
      )}
    </>
  );
}
