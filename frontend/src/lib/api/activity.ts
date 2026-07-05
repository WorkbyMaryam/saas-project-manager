import { apiClient } from './client';
import type { ActivityLog } from '@/types/api';

export const activityApi = {
  async findRecent(organizationId: string, limit = 20): Promise<ActivityLog[]> {
    const { data } = await apiClient.get<ActivityLog[]>(
      `/organizations/${organizationId}/activity-logs`,
      { params: { limit } },
    );
    return data;
  },
};
