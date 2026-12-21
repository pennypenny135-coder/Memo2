import React, { useEffect, useRef } from 'react';
import { FileInput, GitMerge, Replace } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { cn } from '../utils/cn';

interface ImportDialogProps {
  count: number;
  onMerge: () => void;
  onReplace: () => void;
  onCancel: () => void;
}

export const ImportDialog: React.FC<ImportDialogProps> = ({
  count,
  onMerge,
  onReplace,
  onCancel,
}) => {
  const { t } = useI18n();
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cancelRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} aria-hidden="true" />

      <div className="relative z-10 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full p-6 animate-scale-in border border-gray-200 dark:border-gray-700">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400">
            <FileInput size={20} />
          </div>
          <div className="flex-1">
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
              {t('Import memos')}
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {t('Found {count} memos in the file. Choose how to import them.', { count })}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={onMerge}
            className={cn(
              'w-full flex items-start gap-3 text-left px-4 py-3 rounded-xl transition-all',
              'bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-700/60',
              'hover:bg-violet-100 dark:hover:bg-violet-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400'
            )}
          >
            <GitMerge size={18} className="mt-0.5 text-violet-600 dark:text-violet-400 flex-shrink-0" />
            <span>
              <span className="block text-sm font-semibold text-violet-700 dark:text-violet-300">
                {t('Merge (keep existing)')}
              </span>
              <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {t('Merge will add new memos and keep your existing ones.')}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={onReplace}
            className={cn(
              'w-full flex items-start gap-3 text-left px-4 py-3 rounded-xl transition-all',
              'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/60',
              'hover:bg-amber-100 dark:hover:bg-amber-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
            )}
          >
            <Replace size={18} className="mt-0.5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
            <span>
              <span className="block text-sm font-semibold text-amber-700 dark:text-amber-300">
                {t('Replace (clear existing)')}
              </span>
              <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {t('Replace will delete all current memos and import the file.')}
              </span>
            </span>
          </button>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
          >
            {t('Cancel')}
          </button>
        </div>
      </div>
    </div>
  );
};
