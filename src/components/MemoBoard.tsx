import React, { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core';
import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { Memo } from '../types/memo';
import { MemoCard, MemoCardDragOverlay } from './MemoCard';
import { EmptyState } from './EmptyState';

interface MemoBoardProps {
  memos: Memo[];
  allMemos: Memo[];
  isFiltered: boolean;
  onReorder: (memos: Memo[]) => void;
  onToggleComplete: (id: string) => void;
  onEdit: (memo: Memo) => void;
  onDelete: (id: string) => void;
  onTagClick: (tag: string) => void;
  onResetFilter: () => void;
}

export const MemoBoard: React.FC<MemoBoardProps> = ({
  memos,
  allMemos,
  isFiltered,
  onReorder,
  onToggleComplete,
  onEdit,
  onDelete,
  onTagClick,
  onResetFilter,
}) => {
  const [activeMemoId, setActiveMemoId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        // Small distance to prevent accidental drags on button clicks
        distance: 6,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveMemoId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveMemoId(null);
    if (!over || active.id === over.id) return;

    const activeIndex = allMemos.findIndex((m) => m.id === active.id);
    const overIndex = allMemos.findIndex((m) => m.id === over.id);
    if (activeIndex === -1 || overIndex === -1) return;

    const newOrder = arrayMove(allMemos, activeIndex, overIndex);
    onReorder(newOrder);
  };

  const activeMemo = activeMemoId ? allMemos.find((m) => m.id === activeMemoId) : null;

  if (allMemos.length === 0 || (isFiltered && memos.length === 0)) {
    return (
      <EmptyState
        isFiltered={isFiltered && allMemos.length > 0}
        onResetFilter={onResetFilter}
      />
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={allMemos.map((m) => m.id)} strategy={rectSortingStrategy}>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {memos.map((memo) => (
            <MemoCard
              key={memo.id}
              memo={memo}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              onDelete={onDelete}
              onTagClick={onTagClick}
            />
          ))}
        </div>
      </SortableContext>

      <DragOverlay dropAnimation={{ duration: 200, easing: 'ease' }}>
        {activeMemo ? <MemoCardDragOverlay memo={activeMemo} /> : null}
      </DragOverlay>
    </DndContext>
  );
};
