'use client';

import { useEffect, useState } from 'react';
import { Bell, BellRing, Inbox, Loader2 } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';
import { notificationsApi } from '@/lib/api/notifications';
import { cn, formatRelativeTime } from '@/lib/utils';
import type { Notification } from '@/types/api';

export default function InboxPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    notificationsApi
      .findAll()
      .then(setNotifications)
      .finally(() => setIsLoading(false));
  }, []);

  async function handleMarkAsRead(id: string) {
    setNotifications((current) => current.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
    try {
      await notificationsApi.markAsRead(id);
    } catch {
      setNotifications((current) => current.map((n) => (n.id === id ? { ...n, isRead: false } : n)));
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-muted" />
      </div>
    );
  }

  if (notifications.length === 0) {
    return (
      <div className="flex h-full flex-col">
        <EmptyState
          icon={Inbox}
          title="You're all caught up"
          description="Assignments, status changes, and mentions will show up here."
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl divide-y divide-border p-6 sm:p-10">
      {notifications.map((notification) => (
        <button
          key={notification.id}
          onClick={() => !notification.isRead && handleMarkAsRead(notification.id)}
          className={cn(
            'flex w-full items-start gap-3 py-4 text-left transition-colors hover:bg-surface-hover',
            !notification.isRead && 'bg-accent/[0.04]',
          )}
        >
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
            {notification.isRead ? <Bell className="h-4 w-4" /> : <BellRing className="h-4 w-4" />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-foreground">{notification.title}</p>
            <p className="mt-0.5 truncate text-sm text-muted">{notification.message}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <span className="text-xs text-muted">{formatRelativeTime(notification.createdAt)}</span>
            {!notification.isRead && <span className="h-2 w-2 rounded-full bg-accent" />}
          </div>
        </button>
      ))}
    </div>
  );
}
