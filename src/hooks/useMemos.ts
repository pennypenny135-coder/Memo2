import { useState, useEffect, useCallback } from 'react';
import { Memo, MemoColor } from '../types/memo';
import { createMemo, updateMemo } from '../utils/memoUtils';

const STORAGE_KEY = 'memo-wall-memos';

function loadFromStorage(): Memo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Memo[];
  } catch {
    return [];
  }
}

function saveToStorage(memos: Memo[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
  } catch {
    // ignore storage errors
  }
}

export function useMemos() {
  const [memos, setMemos] = useState<Memo[]>(() => {
    const loaded = loadFromStorage();
    return loaded.sort((a, b) => a.order - b.order);
  });

  useEffect(() => {
    saveToStorage(memos);
  }, [memos]);

  const addMemo = useCallback(
    (title: string, content: string, color: MemoColor, tags: string[]) => {
      setMemos((prev) => {
        const maxOrder = prev.length > 0 ? Math.max(...prev.map((m) => m.order)) : -1;
        const memo = createMemo(title, content, color, tags, maxOrder + 1);
        return [...prev, memo];
      });
    },
    []
  );

  const editMemo = useCallback(
    (
      id: string,
      updates: Partial<Pick<Memo, 'title' | 'content' | 'color' | 'tags' | 'completed'>>
    ) => {
      setMemos((prev) =>
        prev.map((m) => (m.id === id ? updateMemo(m, updates) : m))
      );
    },
    []
  );

  const toggleComplete = useCallback((id: string) => {
    setMemos((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, completed: !m.completed, updatedAt: new Date().toISOString() }
          : m
      )
    );
  }, []);

  const deleteMemo = useCallback((id: string) => {
    setMemos((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const clearCompleted = useCallback(() => {
    setMemos((prev) => prev.filter((m) => !m.completed));
  }, []);

  const clearAll = useCallback(() => {
    setMemos([]);
  }, []);

  const reorderMemos = useCallback((newOrder: Memo[]) => {
    const reordered = newOrder.map((m, idx) => ({ ...m, order: idx }));
    setMemos(reordered);
  }, []);

  /** Replace the entire memo list (used by import). */
  const importMemos = useCallback((newMemos: Memo[]) => {
    setMemos(newMemos);
  }, []);

  return {
    memos,
    addMemo,
    editMemo,
    toggleComplete,
    deleteMemo,
    clearCompleted,
    clearAll,
    reorderMemos,
    importMemos,
  };
}
