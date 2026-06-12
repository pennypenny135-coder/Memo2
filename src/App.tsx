import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { AddMemoForm } from './components/AddMemoForm';
import { MemoBoard } from './components/MemoBoard';
import { FilterBar } from './components/FilterBar';
import { ActionsBar } from './components/ActionsBar';
import { EditMemoDialog } from './components/EditMemoDialog';
import { useMemos } from './hooks/useMemos';
import { useTheme } from './hooks/useTheme';
import { useFilter } from './hooks/useFilter';
import { filterMemos, collectAllTags } from './utils/memoUtils';
import { Memo } from './types/memo';

function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    memos,
    addMemo,
    editMemo,
    toggleComplete,
    deleteMemo,
    clearCompleted,
    clearAll,
    reorderMemos,
  } = useMemos();

  const {
    filter,
    isFiltered,
    setStatus,
    toggleTag,
    toggleColorInclude,
    toggleColorExclude,
    resetFilter,
  } = useFilter();

  const [editingMemo, setEditingMemo] = useState<Memo | null>(null);

  // Filtered memos for display
  const filteredMemos = useMemo(() => filterMemos(memos, filter), [memos, filter]);

  // All unique tags across all memos
  const allTags = useMemo(() => collectAllTags(memos), [memos]);

  const completedCount = memos.filter((m) => m.completed).length;

  const handleTagClick = (tag: string) => {
    toggleTag(tag);
  };

  const handleSaveEdit = (
    id: string,
    updates: Partial<Pick<Memo, 'title' | 'content' | 'color' | 'tags' | 'completed'>>
  ) => {
    editMemo(id, updates);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Add Memo */}
        <AddMemoForm onAdd={addMemo} />

        {/* Filter Bar — only show if there are memos or tags */}
        {(memos.length > 0 || isFiltered) && (
          <FilterBar
            filter={filter}
            allTags={allTags}
            isFiltered={isFiltered}
            onSetStatus={setStatus}
            onToggleTag={toggleTag}
            onToggleColorInclude={toggleColorInclude}
            onToggleColorExclude={toggleColorExclude}
            onReset={resetFilter}
            totalCount={memos.length}
            filteredCount={filteredMemos.length}
          />
        )}

        {/* Actions bar — count + clear buttons */}
        {memos.length > 0 && (
          <ActionsBar
            totalCount={memos.length}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
            onClearAll={clearAll}
          />
        )}

        {/* Memo Board */}
        <MemoBoard
          memos={filteredMemos}
          allMemos={memos}
          isFiltered={isFiltered}
          onReorder={reorderMemos}
          onToggleComplete={toggleComplete}
          onEdit={setEditingMemo}
          onDelete={deleteMemo}
          onTagClick={handleTagClick}
          onResetFilter={resetFilter}
        />
      </main>

      {/* Edit Dialog */}
      <EditMemoDialog
        memo={editingMemo}
        onSave={handleSaveEdit}
        onClose={() => setEditingMemo(null)}
      />
    </div>
  );
}

export default App;
