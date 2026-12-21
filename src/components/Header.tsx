import React from 'react';
import { StickyNote, Sun, Moon, Languages } from 'lucide-react';
import { cn } from '../utils/cn';
import { useI18n } from '../i18n/I18nContext';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  const { lang, toggleLang, t } = useI18n();

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200/60 dark:border-gray-800/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-violet-500 rounded-lg flex items-center justify-center shadow-sm">
            <StickyNote size={15} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-none">
              {t('MemoWall')}
            </h1>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-none mt-0.5">
              {t('Your sticky note board')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t('Switch language')}
            title={t('Switch language')}
            className={cn(
              'inline-flex items-center gap-1 px-2 py-2 rounded-lg transition-all text-xs font-semibold',
              'text-gray-500 dark:text-gray-400',
              'hover:bg-gray-100 dark:hover:bg-gray-800',
              'hover:text-gray-700 dark:hover:text-gray-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400'
            )}
          >
            <Languages size={15} />
            {lang === 'zh' ? '中' : 'EN'}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={t('Switch to {mode} mode', {
              mode: t(theme === 'light' ? 'dark' : 'light'),
            })}
            className={cn(
              'p-2 rounded-lg transition-all',
              'text-gray-500 dark:text-gray-400',
              'hover:bg-gray-100 dark:hover:bg-gray-800',
              'hover:text-gray-700 dark:hover:text-gray-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400'
            )}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>
      </div>
    </header>
  );
};
