import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Check, Edit2, Trash2, GripVertical } from 'lucide-react';
import { Memo, MemoColor } from '../types/memo';

import { TagChips } from './TagChips';
import { cn } from '../utils/cn';

/* ── Color maps ────────────────────────────────────── */
const CARD_BG: Record<MemoColor, string> = {
  yellow: 'bg-amber-100 border-amber-300/80 dark:bg-amber-950/70 dark:border-amber-700/60',
  pink:   'bg-rose-100 border-rose-300/80 dark:bg-rose-950/70 dark:border-rose-700/60',
  blue:   'bg-sky-100 border-sky-300/80 dark:bg-sky-950/70 dark:border-sky-700/60',
  green:  'bg-emerald-100 border-emerald-300/80 dark:bg-emerald-950/70 dark:border-emerald-700/60',
  purple: 'bg-violet-100 border-violet-300/80 dark:bg-violet-950/70 dark:border-violet-700/60',
  orange: 'bg-orange-100 border-orange-300/80 dark:bg-orange-950/70 dark:border-orange-700/60',
  slate:  'bg-slate-200 border-slate-300/80 dark:bg-slate-800/80 dark:border-slate-600/60',
};

interface MemoCardProps {
  memo: Memo;
  onToggleComplete: (id: string) => void;
  onEdit: (memo: Memo) => void;
  onDelete: (id: string) => void;
  onTagClick: (tag: string) => void;
}

export const MemoCard: React.FC<MemoCardProps> = ({
  memo,
  onToggleComplete,
  onEdit,
  onDelete,
  onTagClick,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: memo.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: isDragging ? 'none' : (transition ?? undefined),
    rotate: isDragging ? '0deg' : `${memo.rotation}deg`,
    zIndex: isDragging ? 999 : 'auto',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group relative rounded-xl border shadow-sm transition-shadow duration-200',
        CARD_BG[memo.color],
        memo.completed && 'opacity-60 saturate-50',
        isDragging
          ? 'opacity-40 shadow-none'
          : 'hover:shadow-md hover:-translate-y-0.5',
        'animate-memo-in'
      )}
    >
      {/* Drag handle — top right */}
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
        className={cn(
          'absolute top-2 right-2 p-1 rounded-md touch-none',
          'opacity-0 group-hover:opacity-50 hover:!opacity-100 transition-opacity',
          'text-gray-500 dark:text-gray-400',
          'focus-visible:outline-none focus-visible:opacity-100 cursor-grab active:cursor-grabbing'
        )}
      >
        <GripVertical size={14} />
      </button>

      <div className="p-4">
        {/* Completed badge */}
        {memo.completed && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 mb-2">
            <Check size={9} strokeWidth={3} />
            Done
          </span>
        )}

        {/* Title */}
        {memo.title && (
          <h3
            className={cn(
              'text-sm font-semibold text-gray-800 dark:text-gray-100 leading-snug mb-1 pr-6',
              memo.completed && 'line-through text-gray-500 dark:text-gray-500'
            )}
          >
            {memo.title}
          </h3>
        )}

        {/* Content */}
        {memo.content && (
          <p
            className={cn(
              'text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap break-words',
              memo.completed && 'line-through text-gray-400 dark:text-gray-500'
            )}
          >
            {memo.content}
          </p>
        )}

        {/* Tags */}
        <TagChips
          tags={memo.tags}
          color={memo.color}
          onTagClick={onTagClick}
          small
        />

        {/* Footer */}
        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-black/5 dark:border-white/10">
          {/* Timestamp */}
          <span className="text-[10px] text-gray-400 dark:text-gray-500 select-none">
            {new Date(memo.updatedAt).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
            })}
          </span>

          {/* Action buttons */}
          <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
            {/* Complete toggle */}
            <button
              type="button"
              onClick={() => onToggleComplete(memo.id)}
              aria-label={memo.completed ? 'Mark as active' : 'Mark as done'}
              title={memo.completed ? 'Mark as active' : 'Mark as done'}
              className={cn(
                'p-1.5 rounded-lg transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current',
                memo.completed
                  ? 'bg-emerald-200/60 text-emerald-700 dark:bg-emerald-800/40 dark:text-emerald-400 hover:bg-emerald-200'
                  : 'text-gray-400 hover:bg-emerald-100/60 hover:text-emerald-600 dark:hover:bg-emerald-900/30 dark:hover:text-emerald-400'
              )}
            >
              <Check size={13} strokeWidth={2.5} />
            </button>

            {/* Edit */}
            <button
              type="button"
              onClick={() => onEdit(memo)}
              aria-label="Edit memo"
              title="Edit memo"
              className="p-1.5 rounded-lg text-gray-400 hover:bg-black/10 dark:hover:bg-white/10 hover:text-gray-700 dark:hover:text-gray-200 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
            >
              <Edit2 size={13} />
            </button>

            {/* Delete */}
            <button
              type="button"
              onClick={() => onDelete(memo.id)}
              aria-label="Delete memo"
              title="Delete memo"
              className="p-1.5 rounded-lg text-gray-400 hover:bg-red-100/60 dark:hover:bg-red-900/30 hover:text-red-500 dark:hover:text-red-400 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Drag Overlay clone ─────────────────────────────── */
export const MemoCardDragOverlay: React.FC<{ memo: Memo }> = ({ memo }) => {
  return (
    <div
      className={cn(
        'rounded-xl border shadow-2xl cursor-grabbing',
        CARD_BG[memo.color]
      )}
      style={{ rotate: '1.5deg', scale: '1.04' }}
    >
      <div className="p-4">
        {memo.title && (
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-snug mb-1">
            {memo.title}
          </h3>
        )}
        {memo.content && (
          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3">
            {memo.content}
          </p>
        )}
        <TagChips tags={memo.tags} color={memo.color} small />
      </div>
    </div>
  );
};
