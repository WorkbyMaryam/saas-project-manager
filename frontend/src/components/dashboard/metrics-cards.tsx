import { CheckCircle2, CircleDashed, ListTodo, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { TaskStats } from '@/types/api';

interface MetricsCardsProps {
  stats: TaskStats;
}

export function MetricsCards({ stats }: MetricsCardsProps) {
  const done = stats.byStatus.DONE;
  const inProgress = stats.byStatus.IN_PROGRESS + stats.byStatus.IN_REVIEW;
  const completionRate = stats.total === 0 ? 0 : Math.round((done / stats.total) * 100);

  const cards = [
    { label: 'Total tasks', value: stats.total, icon: ListTodo, color: 'text-sky-500' },
    { label: 'In progress', value: inProgress, icon: CircleDashed, color: 'text-amber-500' },
    { label: 'Completed', value: done, icon: CheckCircle2, color: 'text-emerald-500' },
    { label: 'Completion rate', value: `${completionRate}%`, icon: TrendingUp, color: 'text-accent' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <Card key={label}>
          <CardContent className="flex items-center gap-3 p-4">
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-hover ${color}`}>
              <Icon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">{value}</p>
              <p className="text-xs text-muted">{label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
