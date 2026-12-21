import React, { useState } from 'react';
import { Trash2, CheckCircle } from 'lucide-react';
import { ConfirmDialog } from './ConfirmDialog';
import { cn } from '../utils/cn';
import { useI18n } from '../i18n/I18nContext';

interface ActionsBarProps {
  totalCount: number;
  completedCount: number;
  onClearCompleted: () => void;
  onClearAll: () => void;
}

export const ActionsBar: React.FC<ActionsBarProps> = ({
  totalCount,
  completedCount,
  onClearCompleted,
  onClearAll,
}) => {
  const { t } = useI18n();
  const [dialog, setDialog] = useState<null | 'completed' | 'all'>(null);

  const handleConfirm = () => {
    if (dialog === 'completed') onClearCompleted();
    else if (dialog === 'all') onClearAll();
    setDialog(null);
  };

  if (totalCount === 0) return null;

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          {t('{count} memos', { count: totalCount })}
          {completedCount > 0 && (
            <span className="ml-1">
              · {t('{count} done', { count: completedCount })}
            </span>
          )}
        </p>
        <div className="flex items-center gap-2">
          {completedCount > 0 && (
            <button
              type="button"
              onClick={() => setDialog('completed')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
              )}
            >
              <CheckCircle size={13} />
              {t('Clear done ({count})', { count: completedCount })}
            </button>
          )}
          <button
            type="button"
            onClick={() => setDialog('all')}
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
              'text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400'
            )}
          >
            <Trash2 size={13} />
            {t('Clear all')}
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={dialog === 'completed'}
        title={t('Clear completed memos?')}
        description={t('This will permanently remove {count} completed memo(s). This cannot be undone.', {
          count: completedCount,
        })}
        confirmLabel={t('Clear done')}
        variant="warning"
        onConfirm={handleConfirm}
        onCancel={() => setDialog(null)}
      />

      <ConfirmDialog
        open={dialog === 'all'}
        title={t('Clear all memos?')}
        description={t('This will permanently remove all {count} memo(s). This cannot be undone.', {
          count: totalCount,
        })}
        confirmLabel={t('Clear all')}
        variant="danger"
        onConfirm={handleConfirm}
        onCancel={() => setDialog(null)}
      />
    </>
  );
};
