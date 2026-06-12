import React from 'react';
import { cn } from '../utils/cn';
import { MemoColor } from '../types/memo';
import { TAG_TEXT_CLASSES } from '../utils/memoUtils';

interface TagChipsProps {
  tags: string[];
  color?: MemoColor;
  onTagClick?: (tag: string) => void;
  small?: boolean;
}

export const TagChips: React.FC<TagChipsProps> = ({ tags, color, onTagClick, small }) => {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1 mt-1">
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => onTagClick?.(tag)}
          disabled={!onTagClick}
          className={cn(
            'inline-flex items-center rounded-full font-medium transition-all',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current',
            small ? 'px-1.5 py-0 text-[10px]' : 'px-2 py-0.5 text-xs',
            color
              ? cn(
                  TAG_TEXT_CLASSES[color],
                  onTagClick && 'hover:opacity-80 cursor-pointer active:scale-95'
                )
              : cn(
                  'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
                  onTagClick && 'hover:bg-gray-200 dark:hover:bg-gray-600 cursor-pointer active:scale-95'
                ),
            !onTagClick && 'cursor-default'
          )}
        >
          #{tag}
        </button>
      ))}
    </div>
  );
};
