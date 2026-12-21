export type Lang = 'en' | 'zh';

type Dict = Record<string, string>;

/**
 * All UI strings. Keys are the original English text so that calling
 * t('Add Memo') stays readable; the `en` dictionary maps every key to itself.
 */
export const translations: Record<Lang, Dict> = {
  en: {
    'MemoWall': 'MemoWall',
    'Your sticky note board': 'Your sticky note board',
    'Switch to {mode} mode': 'Switch to {mode} mode',
    'dark': 'dark',
    'light': 'light',
    'Switch language': 'Switch language',

    'Quick note — what\'s on your mind?': 'Quick note — what\'s on your mind?',
    'Memo title': 'Memo title',
    'Collapse form': 'Collapse form',
    'Expand form': 'Expand form',
    'Content... use #hashtag to auto-tag': 'Content... use #hashtag to auto-tag',
    'Memo content': 'Memo content',
    'Tags': 'Tags',
    'Press Enter, comma, or space to add. Also auto-parsed from #hashtags in content.':
      'Press Enter, comma, or space to add. Also auto-parsed from #hashtags in content.',
    'Color': 'Color',
    'Add Memo': 'Add Memo',

    'Edit Memo': 'Edit Memo',
    'Close dialog': 'Close dialog',
    'Title': 'Title',
    'Content': 'Content',
    'Write your memo here... #tags are auto-parsed': 'Write your memo here... #tags are auto-parsed',
    'Cancel': 'Cancel',
    'Save changes': 'Save changes',
    'Add tag, e.g. work': 'Add tag, e.g. work',
    'Remove tag {tag}': 'Remove tag {tag}',

    'Filter': 'Filter',
    'Clear': 'Clear',
    'All': 'All',
    'Active': 'Active',
    'Done': 'Done',
    'Untagged': 'Untagged',
    'Color filter': 'Color filter',
    'active': 'active',
    'Show only': 'Show only',
    'Exclude': 'Exclude',
    'Show only {color}': 'Show only {color}',
    'Exclude {color}': 'Exclude {color}',
    'not {color}': 'not {color}',

    'Drag to reorder': 'Drag to reorder',
    'Mark as active': 'Mark as active',
    'Mark as done': 'Mark as done',
    'Edit memo': 'Edit memo',
    'Delete memo': 'Delete memo',

    'No memos match': 'No memos match',
    'Your current filters returned no results. Try adjusting or clearing them.':
      'Your current filters returned no results. Try adjusting or clearing them.',
    'Clear filters': 'Clear filters',
    'Your wall is empty': 'Your wall is empty',
    'Start by adding a memo above. Use #tag in your content to auto-tag.':
      'Start by adding a memo above. Use #tag in your content to auto-tag.',

    'Confirm': 'Confirm',
    '{count} memos': '{count} memos',
    '{count} done': '{count} done',
    'Clear done ({count})': 'Clear done ({count})',
    'Clear all': 'Clear all',
    'Clear completed memos?': 'Clear completed memos?',
    'This will permanently remove {count} completed memo(s). This cannot be undone.':
      'This will permanently remove {count} completed memo(s). This cannot be undone.',
    'Clear done': 'Clear done',
    'Clear all memos?': 'Clear all memos?',
    'This will permanently remove all {count} memo(s). This cannot be undone.':
      'This will permanently remove all {count} memo(s). This cannot be undone.',

    'Yellow': 'Yellow',
    'Pink': 'Pink',
    'Blue': 'Blue',
    'Green': 'Green',
    'Purple': 'Purple',
    'Orange': 'Orange',
    'Slate': 'Slate',

    'Export': 'Export',
    'Import': 'Import',
    'Export memos': 'Export memos',
    'Import memos': 'Import memos',
    'Export all memos to a JSON file': 'Export all memos to a JSON file',
    'Import memos from a JSON file': 'Import memos from a JSON file',
    'Exported {count} memos': 'Exported {count} memos',
    'Import failed': 'Import failed',
    'No memos found in the file': 'No memos found in the file',
    'Invalid JSON file': 'Invalid JSON file',
    'Imported {count} memos': 'Imported {count} memos',
    'Found {count} memos in the file. Choose how to import them.':
      'Found {count} memos in the file. Choose how to import them.',
    'Merge (keep existing)': 'Merge (keep existing)',
    'Replace (clear existing)': 'Replace (clear existing)',
    'Merge will add new memos and keep your existing ones.':
      'Merge will add new memos and keep your existing ones.',
    'Replace will delete all current memos and import the file.':
      'Replace will delete all current memos and import the file.',
  },

  zh: {
    'MemoWall': 'MemoWall',
    'Your sticky note board': '你的便利貼牆',
    'Switch to {mode} mode': '切換到{mode}模式',
    'dark': '深色',
    'light': '淺色',
    'Switch language': '切換語言',

    'Quick note — what\'s on your mind?': '快速記錄 — 有甚麼想法？',
    'Memo title': '備忘標題',
    'Collapse form': '收起表單',
    'Expand form': '展開表單',
    'Content... use #hashtag to auto-tag': '內容... 用 #標籤 自動加上標籤',
    'Memo content': '備忘內容',
    'Tags': '標籤',
    'Press Enter, comma, or space to add. Also auto-parsed from #hashtags in content.':
      '按 Enter、逗號或空格新增。內容中的 #標籤 亦會自動解析。',
    'Color': '顏色',
    'Add Memo': '新增備忘',

    'Edit Memo': '編輯備忘',
    'Close dialog': '關閉對話框',
    'Title': '標題',
    'Content': '內容',
    'Write your memo here... #tags are auto-parsed': '在此寫下備忘... #標籤會自動解析',
    'Cancel': '取消',
    'Save changes': '儲存變更',
    'Add tag, e.g. work': '新增標籤，例如 工作',
    'Remove tag {tag}': '移除標籤 {tag}',

    'Filter': '篩選',
    'Clear': '清除',
    'All': '全部',
    'Active': '進行中',
    'Done': '已完成',
    'Untagged': '無標籤',
    'Color filter': '顏色篩選',
    'active': '生效中',
    'Show only': '只顯示',
    'Exclude': '排除',
    'Show only {color}': '只顯示{color}',
    'Exclude {color}': '排除{color}',
    'not {color}': '非{color}',

    'Drag to reorder': '拖曳以重新排序',
    'Mark as active': '標為進行中',
    'Mark as done': '標為已完成',
    'Edit memo': '編輯備忘',
    'Delete memo': '刪除備忘',

    'No memos match': '沒有符合的備忘',
    'Your current filters returned no results. Try adjusting or clearing them.':
      '目前篩選條件沒有結果，試試調整或清除篩選。',
    'Clear filters': '清除篩選',
    'Your wall is empty': '你的牆還空著',
    'Start by adding a memo above. Use #tag in your content to auto-tag.':
      '先在上方新增備忘。在內容中使用 #標籤 可自動加上標籤。',

    'Confirm': '確認',
    '{count} memos': '{count} 則備忘',
    '{count} done': '{count} 則已完成',
    'Clear done ({count})': '清除已完成 ({count})',
    'Clear all': '全部清除',
    'Clear completed memos?': '清除已完成的備忘？',
    'This will permanently remove {count} completed memo(s). This cannot be undone.':
      '這將永久刪除 {count} 則已完成的備忘，無法復原。',
    'Clear done': '清除已完成',
    'Clear all memos?': '清除所有備忘？',
    'This will permanently remove all {count} memo(s). This cannot be undone.':
      '這將永久刪除全部 {count} 則備忘，無法復原。',

    'Yellow': '黃色',
    'Pink': '粉紅色',
    'Blue': '藍色',
    'Green': '綠色',
    'Purple': '紫色',
    'Orange': '橙色',
    'Slate': '灰色',

    'Export': '匯出',
    'Import': '匯入',
    'Export memos': '匯出備忘',
    'Import memos': '匯入備忘',
    'Export all memos to a JSON file': '將所有備忘匯出為 JSON 檔',
    'Import memos from a JSON file': '從 JSON 檔匯入備忘',
    'Exported {count} memos': '已匯出 {count} 則備忘',
    'Import failed': '匯入失敗',
    'No memos found in the file': '檔案中找不到備忘資料',
    'Invalid JSON file': 'JSON 檔格式無效',
    'Imported {count} memos': '已匯入 {count} 則備忘',
    'Found {count} memos in the file. Choose how to import them.':
      '檔案中找到 {count} 則備忘。選擇匯入方式。',
    'Merge (keep existing)': '合併（保留現有）',
    'Replace (clear existing)': '取代（清除現有）',
    'Merge will add new memos and keep your existing ones.':
      '合併會加入新備忘並保留現有備忘。',
    'Replace will delete all current memos and import the file.':
      '取代會刪除所有現有備忘並匯入檔案內容。',
  },
};

/** Translate a key, substituting {name} placeholders from params. */
export function translate(
  lang: Lang,
  key: string,
  params?: Record<string, string | number>
): string {
  let text = translations[lang]?.[key] ?? translations.en[key] ?? key;
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}
