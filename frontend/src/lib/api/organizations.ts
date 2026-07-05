import { apiClient } from './client';
import type { Organization, OrganizationWithRole, TaskStats } from '@/types/api';

export interface CreateOrganizationPayload {
  name: string;
  slug?: string;
}

export const organizationsApi = {
  async create(payload: CreateOrganizationPayload): Promise<Organization> {
    const { data } = await apiClient.post<Organization>('/organizations', payload);
    return data;
  },
  async findAll(): Promise<OrganizationWithRole[]> {
    const { data } = await apiClient.get<OrganizationWithRole[]>('/organizations');
    return data;
  },
  async findOne(organizationId: string): Promise<Organization> {
    const { data } = await apiClient.get<Organization>(`/organizations/${organizationId}`);
    return data;
  },
  async getStats(organizationId: string): Promise<TaskStats> {
    const { data } = await apiClient.get<TaskStats>(`/organizations/${organizationId}/stats`);
    return data;
  },
};
