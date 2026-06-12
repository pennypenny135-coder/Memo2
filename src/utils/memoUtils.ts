import { Memo, MemoColor, FilterState } from '../types/memo';

export const MEMO_COLORS: MemoColor[] = [
  'yellow',
  'pink',
  'blue',
  'green',
  'purple',
  'orange',
  'slate',
];

export const COLOR_LABELS: Record<MemoColor, string> = {
  yellow: 'Yellow',
  pink: 'Pink',
  blue: 'Blue',
  green: 'Green',
  purple: 'Purple',
  orange: 'Orange',
  slate: 'Slate',
};

/** Light mode color palette */
export const COLOR_CLASSES_LIGHT: Record<MemoColor, string> = {
  yellow: 'bg-amber-100 border-amber-300',
  pink: 'bg-rose-100 border-rose-300',
  blue: 'bg-sky-100 border-sky-300',
  green: 'bg-emerald-100 border-emerald-300',
  purple: 'bg-violet-100 border-violet-300',
  orange: 'bg-orange-100 border-orange-300',
  slate: 'bg-slate-100 border-slate-300',
};

/** Dark mode color palette */
export const COLOR_CLASSES_DARK: Record<MemoColor, string> = {
  yellow: 'bg-amber-900/60 border-amber-600',
  pink: 'bg-rose-900/60 border-rose-600',
  blue: 'bg-sky-900/60 border-sky-600',
  green: 'bg-emerald-900/60 border-emerald-600',
  purple: 'bg-violet-900/60 border-violet-600',
  orange: 'bg-orange-900/60 border-orange-600',
  slate: 'bg-slate-700/80 border-slate-500',
};

/** Dot color swatches for ColorPicker */
export const COLOR_SWATCHES: Record<MemoColor, string> = {
  yellow: 'bg-amber-300',
  pink: 'bg-rose-300',
  blue: 'bg-sky-300',
  green: 'bg-emerald-300',
  purple: 'bg-violet-300',
  orange: 'bg-orange-300',
  slate: 'bg-slate-400',
};

/** Tag text colour per memo color */
export const TAG_TEXT_CLASSES: Record<MemoColor, string> = {
  yellow: 'text-amber-700 bg-amber-200',
  pink: 'text-rose-700 bg-rose-200',
  blue: 'text-sky-700 bg-sky-200',
  green: 'text-emerald-700 bg-emerald-200',
  purple: 'text-violet-700 bg-violet-200',
  orange: 'text-orange-700 bg-orange-200',
  slate: 'text-slate-700 bg-slate-200',
};

export function generateId(): string {
  return `memo-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function generateRotation(): number {
  // -4 to +4 degrees
  return parseFloat((Math.random() * 8 - 4).toFixed(2));
}

export function generateOffset(): { offsetX: number; offsetY: number } {
  return {
    offsetX: parseFloat((Math.random() * 6 - 3).toFixed(2)),
    offsetY: parseFloat((Math.random() * 6 - 3).toFixed(2)),
  };
}

/** Parse #hashtags from content string */
export function parseTagsFromContent(content: string): string[] {
  const regex = /#([a-zA-Z0-9_\u4e00-\u9fa5]+)/g;
  const matches = content.match(regex) || [];
  const tags = matches.map((t) => t.slice(1).toLowerCase());
  return [...new Set(tags)];
}

/** Merge existing tags with parsed tags, normalised & deduplicated */
export function mergeTags(existing: string[], parsed: string[]): string[] {
  const all = [...existing.map((t) => t.toLowerCase()), ...parsed.map((t) => t.toLowerCase())];
  return [...new Set(all)];
}

/** Normalise a tag string (strip #, lowercase) */
export function normaliseTag(tag: string): string {
  return tag.replace(/^#/, '').toLowerCase().trim();
}

/** Filter memos based on FilterState */
export function filterMemos(memos: Memo[], filter: FilterState): Memo[] {
  return memos.filter((memo) => {
    // Status filter
    if (filter.status === 'active' && memo.completed) return false;
    if (filter.status === 'completed' && !memo.completed) return false;
    if (filter.status === 'untagged' && memo.tags.length > 0) return false;

    // Tag filter (OR logic: memo must have at least one of the selected tags)
    if (filter.tags.length > 0) {
      const hasTag = filter.tags.some((t) => memo.tags.includes(t));
      if (!hasTag) return false;
    }

    // Color include filter
    if (filter.colors.length > 0 && !filter.colors.includes(memo.color)) return false;

    // Color exclude filter
    if (filter.excludeColors.length > 0 && filter.excludeColors.includes(memo.color)) return false;

    return true;
  });
}

/** Collect all unique tags from a list of memos */
export function collectAllTags(memos: Memo[]): string[] {
  const tagSet = new Set<string>();
  memos.forEach((m) => m.tags.forEach((t) => tagSet.add(t)));
  return [...tagSet].sort();
}

export function createMemo(
  title: string,
  content: string,
  color: MemoColor,
  tags: string[],
  order: number
): Memo {
  const parsedTags = parseTagsFromContent(content);
  const mergedTags = mergeTags(tags, parsedTags);
  const now = new Date().toISOString();
  return {
    id: generateId(),
    title,
    content,
    color,
    completed: false,
    tags: mergedTags,
    createdAt: now,
    updatedAt: now,
    order,
    rotation: generateRotation(),
    ...generateOffset(),
  };
}

export function updateMemo(
  memo: Memo,
  updates: Partial<Pick<Memo, 'title' | 'content' | 'color' | 'tags' | 'completed'>>
): Memo {
  const content = updates.content ?? memo.content;
  const existingTags = updates.tags ?? memo.tags;
  const parsedTags = parseTagsFromContent(content);
  const mergedTags = mergeTags(existingTags, parsedTags);

  return {
    ...memo,
    ...updates,
    tags: mergedTags,
    updatedAt: new Date().toISOString(),
  };
}
