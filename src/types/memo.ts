export type MemoColor =
  | 'yellow'
  | 'pink'
  | 'blue'
  | 'green'
  | 'purple'
  | 'orange'
  | 'slate';

export interface Memo {
  id: string;
  title: string;
  content: string;
  color: MemoColor;
  completed: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  order: number;
  rotation: number;
  offsetX: number;
  offsetY: number;
}

export type FilterStatus = 'all' | 'active' | 'completed' | 'untagged';

export interface FilterState {
  status: FilterStatus;
  tags: string[];
  colors: MemoColor[];
  excludeColors: MemoColor[];
}
