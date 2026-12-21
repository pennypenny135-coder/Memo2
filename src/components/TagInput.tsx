import React, { useState, KeyboardEvent } from 'react';
import { X } from 'lucide-react';
import { normaliseTag } from '../utils/memoUtils';
import { cn } from '../utils/cn';
import { useI18n } from '../i18n/I18nContext';

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  className?: string;
}

export const TagInput: React.FC<TagInputProps> = ({
  tags,
  onChange,
  placeholder,
  className,
}) => {
  const { t } = useI18n();
  const resolvedPlaceholder = placeholder ?? t('Add tag, e.g. work');
  const [inputValue, setInputValue] = useState('');

  const addTag = (raw: string) => {
    const tag = normaliseTag(raw);
    if (!tag) return;
    if (tags.includes(tag)) {
      setInputValue('');
      return;
    }
    onChange([...tags, tag]);
    setInputValue('');
  };

  const removeTag = (tag: string) => {
    onChange(tags.filter((t) => t !== tag));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',' || e.key === ' ') {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === 'Backspace' && inputValue === '' && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  return (
    <div
      className={cn(
        'flex flex-wrap gap-1.5 items-center min-h-[2.5rem] px-3 py-2 rounded-lg border',
        'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700',
        'focus-within:ring-2 focus-within:ring-violet-400 dark:focus-within:ring-violet-500 focus-within:border-transparent',
        'transition-all',
        className
      )}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300"
        >
          #{tag}
          <button
            type="button"
            onClick={() => removeTag(tag)}
            aria-label={t('Remove tag {tag}', { tag })}
            className="hover:text-violet-900 dark:hover:text-violet-100 transition-colors"
          >
            <X size={10} />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => addTag(inputValue)}
        placeholder={tags.length === 0 ? resolvedPlaceholder : ''}
        className="flex-1 min-w-[120px] bg-transparent outline-none text-sm text-gray-700 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-500"
      />
    </div>
  );
};
