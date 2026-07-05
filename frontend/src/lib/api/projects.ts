import { apiClient } from './client';
import type { Project, ProjectType } from '@/types/api';

export interface CreateProjectPayload {
  name: string;
  key: string;
  description?: string;
  type?: ProjectType;
}

export const projectsApi = {
  async create(organizationId: string, payload: CreateProjectPayload): Promise<Project> {
    const { data } = await apiClient.post<Project>(
      `/organizations/${organizationId}/projects`,
      payload,
    );
    return data;
  },
  async findAll(organizationId: string): Promise<Project[]> {
    const { data } = await apiClient.get<Project[]>(`/organizations/${organizationId}/projects`);
    return data;
  },
  async findOne(organizationId: string, projectId: string): Promise<Project> {
    const { data } = await apiClient.get<Project>(
      `/organizations/${organizationId}/projects/${projectId}`,
    );
    return data;
  },
};
