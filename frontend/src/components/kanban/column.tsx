'use client';

import { Plus } from 'lucide-react';
import { TaskCard } from './task-card';
import { STATUS_CONFIG } from './status-config';
import type { Task, TaskStatus } from '@/types/api';

interface ColumnProps {
  status: TaskStatus;
  tasks: Task[];
  projectKey: string;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onAddTask: (status: TaskStatus) => void;
}

export function Column({ status, tasks, projectKey, onStatusChange, onAddTask }: ColumnProps) {
  const config = STATUS_CONFIG[status];

  return (
    <div className="flex w-72 shrink-0 flex-col rounded-xl bg-surface-hover/60">
      <div className="flex items-center justify-between px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${config.dotClassName}`} />
          <span className="text-sm font-medium text-foreground">{config.label}</span>
          <span className="text-xs text-muted">{tasks.length}</span>
        </div>
        <button
          onClick={() => onAddTask(status)}
          aria-label={`Add task to ${config.label}`}
          className="flex h-6 w-6 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-foreground"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            projectKey={projectKey}
            onStatusChange={(newStatus) => onStatusChange(task.id, newStatus)}
          />
        ))}
        {tasks.length === 0 && (
          <div className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted">
            No tasks
          </div>
        )}
      </div>
    </div>
  );
}
