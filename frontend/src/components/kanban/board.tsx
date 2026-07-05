'use client';

import { Column } from './column';
import { STATUS_ORDER } from './status-config';
import type { Task, TaskStatus } from '@/types/api';

interface BoardProps {
  tasks: Task[];
  projectKey: string;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onAddTask: (status: TaskStatus) => void;
}

export function Board({ tasks, projectKey, onStatusChange, onAddTask }: BoardProps) {
  return (
    <div className="flex h-full gap-3 overflow-x-auto p-4">
      {STATUS_ORDER.map((status) => (
        <Column
          key={status}
          status={status}
          tasks={tasks.filter((task) => task.status === status)}
          projectKey={projectKey}
          onStatusChange={onStatusChange}
          onAddTask={onAddTask}
        />
      ))}
    </div>
  );
}
