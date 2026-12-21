import React, { useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { Memo } from '../types/memo';
import { useI18n } from '../i18n/I18nContext';
import { cn } from '../utils/cn';
import {
  downloadMemos,
  parseImportedMemos,
  mergeMemos,
  renumber,
} from '../utils/importExport';
import { ImportDialog } from './ImportDialog';

interface DataBarProps {
  memos: Memo[];
  onImport: (memos: Memo[], mode: 'merge' | 'replace') => void;
}

type Toast = { message: string; kind: 'success' | 'error' } | null;

export const DataBar: React.FC<DataBarProps> = ({ memos, onImport }) => {
  const { t } = useI18n();
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Memo[] | null>(null);
  const [toast, setToast] = useState<Toast>(null);

  const showToast = (message: string, kind: 'success' | 'error') => {
    setToast({ message, kind });
    window.setTimeout(() => setToast(null), 3500);
  };

  const handleExport = () => {
    downloadMemos(memos);
    showToast(t('Exported {count} memos', { count: memos.length }), 'success');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow re-selecting the same file
    if (!file) return;

    try {
      const text = await file.text();
      const imported = parseImportedMemos(text);
      setPending(imported);
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      const message =
        code === 'Invalid JSON file'
          ? t('Invalid JSON file')
          : code === 'No memos found in the file'
            ? t('No memos found in the file')
            : t('Import failed');
      showToast(message, 'error');
    }
  };

  const handleConfirm = (mode: 'merge' | 'replace') => {
    if (!pending) return;
    const result = mode === 'merge' ? mergeMemos(memos, pending) : renumber(pending);
    onImport(result, mode);
    showToast(t('Imported {count} memos', { count: result.length }), 'success');
    setPending(null);
  };

  return (
    <>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={handleExport}
          disabled={memos.length === 0}
          title={t('Export all memos to a JSON file')}
          className={cn(
            'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400',
            memos.length === 0
              ? 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
              : 'text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20'
          )}
        >
          <Download size={13} />
          {t('Export')}
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          title={t('Import memos from a JSON file')}
          className={cn(
            'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
            'text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400'
          )}
        >
          <Upload size={13} />
          {t('Import')}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {pending && (
        <ImportDialog
          count={pending.length}
          onMerge={() => handleConfirm('merge')}
          onReplace={() => handleConfirm('replace')}
          onCancel={() => setPending(null)}
        />
      )}

      {toast && (
        <div
          className={cn(
            'fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium animate-fade-in',
            toast.kind === 'success'
              ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900'
              : 'bg-red-500 text-white'
          )}
          role="status"
        >
          {toast.message}
        </div>
      )}
    </>
  );
};
