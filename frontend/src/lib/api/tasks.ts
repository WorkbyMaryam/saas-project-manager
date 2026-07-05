import { apiClient } from './client';
import type { Task, TaskPriority, TaskStatus, TaskType } from '@/types/api';

export interface CreateTaskPayload {
  title: string;
  description?: string;
  priority?: TaskPriority;
  type?: TaskType;
  assigneeId?: string;
  dueDate?: string;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  type?: TaskType;
  assigneeId?: string | null;
  position?: number;
  dueDate?: string;
}

export const tasksApi = {
  async create(
    organizationId: string,
    projectId: string,
    payload: CreateTaskPayload,
  ): Promise<Task> {
    const { data } = await apiClient.post<Task>(
      `/organizations/${organizationId}/projects/${projectId}/tasks`,
      payload,
    );
    return data;
  },
  async findAll(organizationId: string, projectId: string): Promise<Task[]> {
    const { data } = await apiClient.get<Task[]>(
      `/organizations/${organizationId}/projects/${projectId}/tasks`,
    );
    return data;
  },
  async update(
    organizationId: string,
    projectId: string,
    taskId: string,
    payload: UpdateTaskPayload,
  ): Promise<Task> {
    const { data } = await apiClient.patch<Task>(
      `/organizations/${organizationId}/projects/${projectId}/tasks/${taskId}`,
      payload,
    );
    return data;
  },
};
