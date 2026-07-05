import Link from 'next/link';
import { Bell } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { formatRelativeTime } from '@/lib/utils';
import type { Notification } from '@/types/api';

export function NotificationsPanel({ notifications }: { notifications: Notification[] }) {
  const preview = notifications.slice(0, 5);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Notifications</CardTitle>
        {unreadCount > 0 && (
          <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
            {unreadCount} new
          </span>
        )}
      </CardHeader>
      <CardContent className="flex-1">
        {preview.length === 0 ? (
          <EmptyState icon={Bell} title="Nothing new" description="You'll see task assignments and updates here." />
        ) : (
          <ul className="space-y-3">
            {preview.map((notification) => (
              <li key={notification.id} className="flex items-start gap-2">
                <span
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${notification.isRead ? 'bg-transparent' : 'bg-accent'}`}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm text-foreground">{notification.title}</p>
                  <p className="text-xs text-muted">{formatRelativeTime(notification.createdAt)}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
      <div className="border-t border-border p-3">
        <Link href="/inbox" className="text-xs font-medium text-accent hover:underline">
          View all in Inbox
        </Link>
      </div>
    </Card>
  );
}
