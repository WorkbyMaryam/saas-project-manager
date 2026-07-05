'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { FolderKanban, Loader2 } from 'lucide-react';
import { Board } from '@/components/kanban/board';
import { NewTaskDialog } from '@/components/kanban/new-task-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { useAuth } from '@/hooks/use-auth';
import { useOrganization } from '@/hooks/use-organization';
import { projectsApi } from '@/lib/api/projects';
import { tasksApi } from '@/lib/api/tasks';
import { getErrorMessage } from '@/lib/api/errors';
import type { Project, Task, TaskStatus } from '@/types/api';

export default function ProjectBoardPage() {
  const { id: projectId } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { currentOrganization } = useOrganization();
  const organizationId = currentOrganization?.id;

  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialogStatus, setDialogStatus] = useState<TaskStatus | null>(null);

  const load = useCallback(async () => {
    if (!organizationId) return;
    setIsLoading(true);
    setError(null);
    try {
      const [projectData, tasksData] = await Promise.all([
        projectsApi.findOne(organizationId, projectId),
        tasksApi.findAll(organizationId, projectId),
      ]);
      setProject(projectData);
      setTasks(tasksData);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load this project'));
    } finally {
      setIsLoading(false);
    }
  }, [organizationId, projectId]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleStatusChange(taskId: string, status: TaskStatus) {
    if (!organizationId) return;
    const previous = tasks;
    setTasks((current) => current.map((t) => (t.id === taskId ? { ...t, status } : t)));
    try {
      await tasksApi.update(organizationId, projectId, taskId, { status });
    } catch {
      setTasks(previous);
    }
  }

  async function handleCreateTask(input: {
    title: string;
    description?: string;
    priority: Task['priority'];
    type: Task['type'];
    assignToMe: boolean;
  }) {
    if (!organizationId || !dialogStatus) return;
    const created = await tasksApi.create(organizationId, projectId, {
      title: input.title,
      description: input.description,
      priority: input.priority,
      type: input.type,
      assigneeId: input.assignToMe && user ? user.id : undefined,
    });
    const task =
      dialogStatus !== 'BACKLOG'
        ? await tasksApi.update(organizationId, projectId, created.id, { status: dialogStatus })
        : created;
    setTasks((current) => [...current, task]);
  }

  if (!organizationId || isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-muted" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <EmptyState
        icon={FolderKanban}
        title="Couldn't load this project"
        description={error ?? 'It may not exist, or you may not have access to it.'}
      />
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-center gap-2 text-xs font-medium text-muted">
          <span className="rounded bg-accent/10 px-1.5 py-0.5 text-accent">{project.key}</span>
          {project.type}
        </div>
        <h1 className="mt-1 text-lg font-semibold text-foreground">{project.name}</h1>
        {project.description && <p className="mt-1 text-sm text-muted">{project.description}</p>}
      </div>

      <div className="min-h-0 flex-1">
        <Board
          tasks={tasks}
          projectKey={project.key}
          onStatusChange={handleStatusChange}
          onAddTask={setDialogStatus}
        />
      </div>

      <NewTaskDialog
        open={dialogStatus !== null}
        status={dialogStatus}
        onClose={() => setDialogStatus(null)}
        onSubmit={handleCreateTask}
      />
    </div>
  );
}
