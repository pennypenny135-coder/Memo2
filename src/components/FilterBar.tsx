import React, { useState } from 'react';
import { X, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { FilterState, FilterStatus, MemoColor } from '../types/memo';
import { MEMO_COLORS, COLOR_LABELS, COLOR_SWATCHES } from '../utils/memoUtils';
import { cn } from '../utils/cn';
import { useI18n } from '../i18n/I18nContext';

interface FilterBarProps {
  filter: FilterState;
  allTags: string[];
  isFiltered: boolean;
  onSetStatus: (status: FilterStatus) => void;
  onToggleTag: (tag: string) => void;
  onToggleColorInclude: (color: MemoColor) => void;
  onToggleColorExclude: (color: MemoColor) => void;
  onReset: () => void;
  totalCount: number;
  filteredCount: number;
}

const STATUS_KEYS: { value: FilterStatus; labelKey: string }[] = [
  { value: 'all', labelKey: 'All' },
  { value: 'active', labelKey: 'Active' },
  { value: 'completed', labelKey: 'Done' },
  { value: 'untagged', labelKey: 'Untagged' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  filter,
  allTags,
  isFiltered,
  onSetStatus,
  onToggleTag,
  onToggleColorInclude,
  onToggleColorExclude,
  onReset,
  totalCount,
  filteredCount,
}) => {
  const { t } = useI18n();
  const [colorExpanded, setColorExpanded] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-gray-400" />
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {t('Filter')}
          </span>
          {isFiltered && (
            <span className="text-xs text-violet-600 dark:text-violet-400 font-medium">
              {filteredCount} / {totalCount}
            </span>
          )}
        </div>
        {isFiltered && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded"
          >
            <X size={12} />
            {t('Clear')}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {STATUS_KEYS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onSetStatus(opt.value)}
            aria-pressed={filter.status === opt.value}
            className={cn(
              'px-3 py-1 rounded-full text-xs font-medium transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400',
              filter.status === opt.value
                ? 'bg-violet-500 text-white shadow-sm'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            )}
          >
            {t(opt.labelKey)}
          </button>
        ))}
      </div>

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onToggleTag(tag)}
              aria-pressed={filter.tags.includes(tag)}
              className={cn(
                'px-2.5 py-1 rounded-full text-xs font-medium transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400',
                filter.tags.includes(tag)
                  ? 'bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300 ring-1 ring-violet-300 dark:ring-violet-600'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:text-violet-600 dark:hover:text-violet-400'
              )}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      <div>
        <button
          type="button"
          onClick={() => setColorExpanded((v) => !v)}
          className="flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded"
        >
          {colorExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          {t('Color filter')}
          {(filter.colors.length > 0 || filter.excludeColors.length > 0) && (
            <span className="ml-1 px-1.5 py-0.5 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400 text-[10px]">
              {t('active')}
            </span>
          )}
        </button>

        {colorExpanded && (
          <div className="mt-2.5 space-y-2">
            <div>
              <p className="text-[10px] font-medium text-gray-400 dark:text-gray-500 mb-1.5 uppercase tracking-wider">
                {t('Show only')}
              </p>
              <div className="flex flex-wrap gap-2">
                {MEMO_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    title={t('Show only {color}', { color: t(COLOR_LABELS[color]) })}
                    aria-pressed={filter.colors.includes(color)}
                    onClick={() => onToggleColorInclude(color)}
                    className={cn(
                      'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400',
                      filter.colors.includes(color)
                        ? 'bg-gray-800 dark:bg-gray-100 text-white dark:text-gray-900'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                    )}
                  >
                    <span className={cn('w-2.5 h-2.5 rounded-full flex-shrink-0', COLOR_SWATCHES[color])} />
                    {t(COLOR_LABELS[color])}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-medium text-gray-400 dark:text-gray-500 mb-1.5 uppercase tracking-wider">
                {t('Exclude')}
              </p>
              <div className="flex flex-wrap gap-2">
                {MEMO_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    title={t('Exclude {color}', { color: t(COLOR_LABELS[color]) })}
                    aria-pressed={filter.excludeColors.includes(color)}
                    onClick={() => onToggleColorExclude(color)}
                    className={cn(
                      'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400',
                      filter.excludeColors.includes(color)
                        ? 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 ring-1 ring-red-300 dark:ring-red-700'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500'
                    )}
                  >
                    <span className={cn('w-2.5 h-2.5 rounded-full flex-shrink-0 opacity-50', COLOR_SWATCHES[color])} />
                    {t('not {color}', { color: t(COLOR_LABELS[color]) })}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
