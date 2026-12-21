import React from 'react';
import { StickyNote, FilterX } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

interface EmptyStateProps {
  isFiltered: boolean;
  onResetFilter: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ isFiltered, onResetFilter }) => {
  const { t, lang } = useI18n();

  if (isFiltered) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
          <FilterX size={28} className="text-gray-400 dark:text-gray-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-1">
          {t('No memos match')}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-5 max-w-xs">
          {t('Your current filters returned no results. Try adjusting or clearing them.')}
        </p>
        <button
          type="button"
          onClick={onResetFilter}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 text-sm font-medium hover:bg-violet-200 dark:hover:bg-violet-900/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <FilterX size={15} />
          {t('Clear filters')}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 bg-amber-200 dark:bg-amber-800/50 rounded-lg rotate-6 shadow" />
        <div className="absolute inset-0 bg-rose-200 dark:bg-rose-800/50 rounded-lg -rotate-3 shadow" />
        <div className="absolute inset-0 bg-sky-200 dark:bg-sky-800/50 rounded-lg rotate-1 shadow flex items-center justify-center">
          <StickyNote size={36} className="text-sky-500 dark:text-sky-400" />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
        {t('Your wall is empty')}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-500 max-w-xs">
        {lang === 'zh' ? (
          <>
            先在上方新增備忘。在內容中使用{' '}
            <span className="font-mono text-xs bg-gray-100 dark:bg-gray-800 px-1 rounded">
              #標籤
            </span>{' '}
            可自動加上標籤。
          </>
        ) : (
          <>
            Start by adding a memo above. Use{' '}
            <span className="font-mono text-xs bg-gray-100 dark:bg-gray-800 px-1 rounded">
              #tag
            </span>{' '}
            in your content to auto-tag.
          </>
        )}
      </p>
    </div>
  );
};
