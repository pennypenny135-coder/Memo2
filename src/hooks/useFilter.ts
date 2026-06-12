import { useState, useCallback } from 'react';
import { FilterState, FilterStatus, MemoColor } from '../types/memo';

const defaultFilter: FilterState = {
  status: 'all',
  tags: [],
  colors: [],
  excludeColors: [],
};

export function useFilter() {
  const [filter, setFilter] = useState<FilterState>(defaultFilter);

  const setStatus = useCallback((status: FilterStatus) => {
    setFilter((f) => ({ ...f, status }));
  }, []);

  const toggleTag = useCallback((tag: string) => {
    setFilter((f) => {
      const exists = f.tags.includes(tag);
      return {
        ...f,
        tags: exists ? f.tags.filter((t) => t !== tag) : [...f.tags, tag],
      };
    });
  }, []);

  const clearTags = useCallback(() => {
    setFilter((f) => ({ ...f, tags: [] }));
  }, []);

  const toggleColorInclude = useCallback((color: MemoColor) => {
    setFilter((f) => {
      const exists = f.colors.includes(color);
      return {
        ...f,
        colors: exists ? f.colors.filter((c) => c !== color) : [...f.colors, color],
        // Remove from exclude if adding to include
        excludeColors: f.excludeColors.filter((c) => c !== color),
      };
    });
  }, []);

  const toggleColorExclude = useCallback((color: MemoColor) => {
    setFilter((f) => {
      const exists = f.excludeColors.includes(color);
      return {
        ...f,
        excludeColors: exists ? f.excludeColors.filter((c) => c !== color) : [...f.excludeColors, color],
        // Remove from include if adding to exclude
        colors: f.colors.filter((c) => c !== color),
      };
    });
  }, []);

  const resetFilter = useCallback(() => {
    setFilter(defaultFilter);
  }, []);

  const isFiltered =
    filter.status !== 'all' ||
    filter.tags.length > 0 ||
    filter.colors.length > 0 ||
    filter.excludeColors.length > 0;

  return {
    filter,
    isFiltered,
    setStatus,
    toggleTag,
    clearTags,
    toggleColorInclude,
    toggleColorExclude,
    resetFilter,
  };
}
