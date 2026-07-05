import type { TaskStatus } from '@/types/api';

export const STATUS_CONFIG: Record<TaskStatus, { label: string; dotClassName: string }> = {
  BACKLOG: { label: 'Backlog', dotClassName: 'bg-zinc-400' },
  TODO: { label: 'Todo', dotClassName: 'bg-sky-500' },
  IN_PROGRESS: { label: 'In Progress', dotClassName: 'bg-amber-500' },
  IN_REVIEW: { label: 'In Review', dotClassName: 'bg-violet-500' },
  DONE: { label: 'Done', dotClassName: 'bg-emerald-500' },
};

export const STATUS_ORDER: TaskStatus[] = ['BACKLOG', 'TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'];
