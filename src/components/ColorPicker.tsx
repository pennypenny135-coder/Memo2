import React from 'react';
import { MemoColor } from '../types/memo';
import { MEMO_COLORS, COLOR_SWATCHES, COLOR_LABELS } from '../utils/memoUtils';
import { cn } from '../utils/cn';
import { useI18n } from '../i18n/I18nContext';

interface ColorPickerProps {
  value: MemoColor;
  onChange: (color: MemoColor) => void;
  className?: string;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ value, onChange, className }) => {
  const { t } = useI18n();
  return (
    <div className={cn('flex items-center gap-2 flex-wrap', className)}>
      {MEMO_COLORS.map((color) => (
        <button
          key={color}
          type="button"
          title={t(COLOR_LABELS[color])}
          aria-label={`${t('Color')}: ${t(COLOR_LABELS[color])}`}
          aria-pressed={value === color}
          onClick={() => onChange(color)}
          className={cn(
            'w-7 h-7 rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-current',
            COLOR_SWATCHES[color],
            value === color
              ? 'ring-2 ring-offset-2 ring-gray-700 dark:ring-gray-200 scale-110'
              : 'hover:scale-105 opacity-80 hover:opacity-100'
          )}
        />
      ))}
    </div>
  );
};
