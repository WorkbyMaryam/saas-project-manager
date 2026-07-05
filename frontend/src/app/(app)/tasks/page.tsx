import { CheckSquare } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';

export default function TasksPage() {
  return (
    <div className="flex h-full flex-col">
      <EmptyState
        icon={CheckSquare}
        title="A cross-project task list is coming soon"
        description="This view will list every task assigned to you once the Tasks API is built. For now, open a project board to see its tasks."
      />
    </div>
  );
}
