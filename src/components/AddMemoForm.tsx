import React, { useState, useRef } from 'react';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { MemoColor } from '../types/memo';
import { ColorPicker } from './ColorPicker';
import { TagInput } from './TagInput';
import { cn } from '../utils/cn';

interface AddMemoFormProps {
  onAdd: (title: string, content: string, color: MemoColor, tags: string[]) => void;
}

export const AddMemoForm: React.FC<AddMemoFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState<MemoColor>('yellow');
  const [tags, setTags] = useState<string[]>([]);
  const [expanded, setExpanded] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;
    onAdd(title.trim(), content.trim(), color, tags);
    setTitle('');
    setContent('');
    setColor('yellow');
    setTags([]);
    titleRef.current?.focus();
  };

  const isEmpty = !title.trim() && !content.trim();

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-200"
    >
      {/* Collapsed / always-visible row */}
      <div className="flex items-center gap-3 px-4 py-3">
        <input
          ref={titleRef}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          placeholder="Quick note — what's on your mind?"
          aria-label="Memo title"
          className="flex-1 bg-transparent text-gray-800 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 text-sm font-medium outline-none"
        />
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? 'Collapse form' : 'Expand form'}
          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {/* Expanded section */}
      <div
        className={cn(
          'overflow-hidden transition-all duration-300',
          expanded ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-800 pt-3">
          {/* Content textarea */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Content... use #hashtag to auto-tag"
            aria-label="Memo content"
            rows={3}
            className="w-full bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-500 text-sm rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 outline-none resize-none focus:ring-2 focus:ring-violet-400 dark:focus:ring-violet-500 focus:border-transparent transition-all"
          />

          {/* Tags */}
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
              Tags
            </label>
            <TagInput tags={tags} onChange={setTags} />
            <p className="mt-1 text-[11px] text-gray-400 dark:text-gray-500">
              Press Enter, comma, or space to add. Also auto-parsed from #hashtags in content.
            </p>
          </div>

          {/* Color */}
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
              Color
            </label>
            <ColorPicker value={color} onChange={setColor} />
          </div>

          {/* Submit */}
          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={isEmpty}
              className={cn(
                'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-violet-400',
                isEmpty
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                  : 'bg-violet-500 hover:bg-violet-600 active:scale-95 text-white shadow-sm shadow-violet-200 dark:shadow-violet-900'
              )}
            >
              <Plus size={16} />
              Add Memo
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};
