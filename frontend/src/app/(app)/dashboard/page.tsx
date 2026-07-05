'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Loader2, Plus } from 'lucide-react';
import { MetricsCards } from '@/components/dashboard/metrics-cards';
import { ActivityFeed } from '@/components/dashboard/activity-feed';
import { NotificationsPanel } from '@/components/dashboard/notifications-panel';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { useOrganization } from '@/hooks/use-organization';
import { organizationsApi } from '@/lib/api/organizations';
import { activityApi } from '@/lib/api/activity';
import { notificationsApi } from '@/lib/api/notifications';
import type { ActivityLog, Notification, TaskStats } from '@/types/api';

export default function DashboardPage() {
  const { user } = useAuth();
  const { currentOrganization } = useOrganization();
  const organizationId = currentOrganization?.id;

  const [stats, setStats] = useState<TaskStats | null>(null);
  const [activity, setActivity] = useState<ActivityLog[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    if (!organizationId) return;
    setIsLoading(true);
    const [statsData, activityData, notificationsData] = await Promise.all([
      organizationsApi.getStats(organizationId),
      activityApi.findRecent(organizationId, 10),
      notificationsApi.findAll(),
    ]);
    setStats(statsData);
    setActivity(activityData);
    setNotifications(notificationsData);
    setIsLoading(false);
  }, [organizationId]);

  useEffect(() => {
    load();
  }, [load]);

  if (!organizationId || isLoading || !stats) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-muted" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 sm:p-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-foreground">
            Welcome back{user?.firstName ? `, ${user.firstName}` : ''}
          </h1>
          <p className="text-sm text-muted">Here&apos;s what&apos;s happening in {currentOrganization?.name}.</p>
        </div>
        <Link href="/projects">
          <Button>
            <Plus className="h-4 w-4" />
            New project
          </Button>
        </Link>
      </div>

      <MetricsCards stats={stats} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ActivityFeed logs={activity} />
        </div>
        <NotificationsPanel notifications={notifications} />
      </div>
    </div>
  );
}
