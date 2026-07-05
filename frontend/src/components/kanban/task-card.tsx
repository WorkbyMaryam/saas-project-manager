'use client';

import { Bug, BookOpen, CheckCircle2, Rocket } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { PriorityBadge } from './priority-badge';
import { STATUS_CONFIG } from './status-config';
import type { Task, TaskStatus } from '@/types/api';

const TYPE_ICON = {
  TASK: CheckCircle2,
  BUG: Bug,
  STORY: BookOpen,
  EPIC: Rocket,
} as const;

interface TaskCardProps {
  task: Task;
  projectKey: string;
  onStatusChange: (status: TaskStatus) => void;
}

export function TaskCard({ task, projectKey, onStatusChange }: TaskCardProps) {
  const TypeIcon = TYPE_ICON[task.type];

  return (
    <div className="group rounded-lg border border-border bg-surface p-3 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1 text-xs font-medium text-muted">
          <TypeIcon className="h-3.5 w-3.5" />
          {projectKey}-{task.number}
        </span>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(e.target.value as TaskStatus)}
          className="rounded border border-transparent bg-transparent text-xs text-muted opacity-0 transition-opacity focus:opacity-100 focus:outline-none group-hover:opacity-100"
        >
          {Object.entries(STATUS_CONFIG).map(([status, config]) => (
            <option key={status} value={status}>
              Move to {config.label}
            </option>
          ))}
        </select>
      </div>

      <p className="mb-3 text-sm font-medium leading-snug text-foreground">{task.title}</p>

      <div className="flex items-center justify-between">
        <PriorityBadge priority={task.priority} />
        {task.assignee ? (
          <Avatar user={task.assignee} size="sm" />
        ) : (
          <div className="h-6 w-6 rounded-full border border-dashed border-border" />
        )}
      </div>
    </div>
  );
}
