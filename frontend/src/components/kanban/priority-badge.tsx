import { ArrowDown, ArrowUp, ChevronsUp, Minus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { TaskPriority } from '@/types/api';

const CONFIG: Record<TaskPriority, { label: string; variant: 'neutral' | 'info' | 'warning' | 'danger'; icon: typeof Minus }> = {
  LOWEST: { label: 'Lowest', variant: 'neutral', icon: ArrowDown },
  LOW: { label: 'Low', variant: 'neutral', icon: ArrowDown },
  MEDIUM: { label: 'Medium', variant: 'info', icon: Minus },
  HIGH: { label: 'High', variant: 'warning', icon: ArrowUp },
  HIGHEST: { label: 'Highest', variant: 'danger', icon: ChevronsUp },
};

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const { label, variant, icon: Icon } = CONFIG[priority];
  return (
    <Badge variant={variant}>
      <Icon className="h-3 w-3" />
      {label}
    </Badge>
  );
}
