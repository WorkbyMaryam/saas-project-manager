import { apiClient } from './client';
import type { Notification } from '@/types/api';

export const notificationsApi = {
  async findAll(): Promise<Notification[]> {
    const { data } = await apiClient.get<Notification[]>('/notifications');
    return data;
  },
  async markAsRead(notificationId: string): Promise<Notification> {
    const { data } = await apiClient.patch<Notification>(`/notifications/${notificationId}/read`);
    return data;
  },
};
