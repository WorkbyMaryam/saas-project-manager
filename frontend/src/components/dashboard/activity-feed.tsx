import { CheckCircle2, FolderPlus, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { EmptyState } from '@/components/ui/empty-state';
import { formatRelativeTime } from '@/lib/utils';
import type { ActivityLog } from '@/types/api';

const ACTION_CONFIG: Record<string, { icon: typeof CheckCircle2; describe: (log: ActivityLog) => string }> = {
  'project.created': { icon: FolderPlus, describe: () => 'created a new project' },
  'task.created': {
    icon: CheckCircle2,
    describe: (log) => `created task "${(log.metadata?.title as string) ?? ''}"`,
  },
  'task.status_changed': {
    icon: RefreshCw,
    describe: (log) => {
      const from = log.metadata?.from as string | undefined;
      const to = log.metadata?.to as string | undefined;
      return from && to ? `moved a task from ${from} to ${to}` : 'changed a task status';
    },
  },
};

function describeActivity(log: ActivityLog): { icon: typeof CheckCircle2; text: string } {
  const config = ACTION_CONFIG[log.action];
  if (!config) return { icon: RefreshCw, text: log.action };
  return { icon: config.icon, text: config.describe(log) };
}

export function ActivityFeed({ logs }: { logs: ActivityLog[] }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        {logs.length === 0 ? (
          <EmptyState icon={RefreshCw} title="No activity yet" description="Actions across this workspace will show up here." />
        ) : (
          <ul className="space-y-4">
            {logs.map((log) => {
              const { icon: Icon, text } = describeActivity(log);
              const actorName = log.actor.firstName ?? log.actor.email;
              return (
                <li key={log.id} className="flex items-start gap-3">
                  <Avatar user={log.actor} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">{actorName}</span> {text}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                      <Icon className="h-3 w-3" />
                      {formatRelativeTime(log.createdAt)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
