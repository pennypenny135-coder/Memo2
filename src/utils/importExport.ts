import { Memo, MemoColor } from '../types/memo';
import { MEMO_COLORS, generateId, generateRotation, generateOffset, normaliseTag } from './memoUtils';

export interface ExportPayload {
  app: string;
  version: number;
  exportedAt: string;
  count: number;
  memos: Memo[];
}

const APP_NAME = 'MemoWall';
const VERSION = 1;

/** Build the export payload object. */
export function buildExportPayload(memos: Memo[]): ExportPayload {
  return {
    app: APP_NAME,
    version: VERSION,
    exportedAt: new Date().toISOString(),
    count: memos.length,
    memos,
  };
}

/** Trigger a browser download of all memos as a JSON file. */
export function downloadMemos(memos: Memo[]): void {
  const payload = buildExportPayload(memos);
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const date = new Date().toISOString().slice(0, 10);
  const link = document.createElement('a');
  link.href = url;
  link.download = `memowall-${date}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Give the browser a moment to start the download before revoking.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Normalise a single imported object into a valid Memo. Returns null if unusable. */
function normaliseMemo(raw: unknown, index: number): Memo | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;

  const title = typeof r.title === 'string' ? r.title : '';
  const content = typeof r.content === 'string' ? r.content : '';
  if (!title.trim() && !content.trim()) return null;

  const color: MemoColor =
    typeof r.color === 'string' && (MEMO_COLORS as string[]).includes(r.color)
      ? (r.color as MemoColor)
      : 'yellow';

  const tags = Array.isArray(r.tags)
    ? [...new Set(r.tags.filter((t): t is string => typeof t === 'string').map(normaliseTag).filter(Boolean))]
    : [];

  const now = new Date().toISOString();
  const validDate = (v: unknown): string =>
    typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? v : now;

  const num = (v: unknown, fallback: number): number =>
    typeof v === 'number' && Number.isFinite(v) ? v : fallback;

  return {
    id: typeof r.id === 'string' && r.id ? r.id : generateId(),
    title,
    content,
    color,
    completed: r.completed === true,
    tags,
    createdAt: validDate(r.createdAt),
    updatedAt: validDate(r.updatedAt),
    order: num(r.order, index),
    rotation: num(r.rotation, generateRotation()),
    offsetX: num(r.offsetX, generateOffset().offsetX),
    offsetY: num(r.offsetY, generateOffset().offsetY),
  };
}

/**
 * Parse an imported JSON string into a clean Memo array.
 * Accepts either the full export payload or a plain array of memos.
 * Throws an Error with a caller-friendly message on failure.
 */
export function parseImportedMemos(json: string): Memo[] {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    throw new Error('Invalid JSON file');
  }

  const rawMemos: unknown = Array.isArray(data)
    ? data
    : data && typeof data === 'object' && Array.isArray((data as Record<string, unknown>).memos)
      ? (data as Record<string, unknown>).memos
      : null;

  if (!rawMemos) throw new Error('No memos found in the file');

  const memos = (rawMemos as unknown[])
    .map((m, i) => normaliseMemo(m, i))
    .filter((m): m is Memo => m !== null);

  if (memos.length === 0) throw new Error('No memos found in the file');
  return memos;
}

/** Renumber a memo list so `order` is contiguous from 0. */
export function renumber(memos: Memo[]): Memo[] {
  return memos.map((m, idx) => ({ ...m, order: idx }));
}

/**
 * Merge incoming memos into existing ones, skipping duplicate ids and
 * renumbering the result. Existing memos keep their order; new ones append.
 */
export function mergeMemos(existing: Memo[], incoming: Memo[]): Memo[] {
  const seen = new Set(existing.map((m) => m.id));
  const additions = incoming
    .filter((m) => !seen.has(m.id))
    .map((m) => ({ ...m }));
  return renumber([...existing, ...additions]);
}
