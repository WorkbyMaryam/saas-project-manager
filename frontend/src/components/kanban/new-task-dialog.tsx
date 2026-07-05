'use client';

import { useState, type FormEvent } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/hooks/use-auth';
import { TaskPriority, TaskType, type TaskStatus } from '@/types/api';
import { STATUS_CONFIG } from './status-config';

interface NewTaskDialogProps {
  open: boolean;
  status: TaskStatus | null;
  onClose: () => void;
  onSubmit: (input: {
    title: string;
    description?: string;
    priority: TaskPriority;
    type: TaskType;
    assignToMe: boolean;
  }) => Promise<void>;
}

export function NewTaskDialog({ open, status, onClose, onSubmit }: NewTaskDialogProps) {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.MEDIUM);
  const [type, setType] = useState<TaskType>(TaskType.TASK);
  const [assignToMe, setAssignToMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function reset() {
    setTitle('');
    setDescription('');
    setPriority(TaskPriority.MEDIUM);
    setType(TaskType.TASK);
    setAssignToMe(false);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit({ title, description: description || undefined, priority, type, assignToMe });
      reset();
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="New task"
      description={status ? `Adding to ${STATUS_CONFIG[status].label}` : undefined}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="taskTitle">Title</Label>
          <Input
            id="taskTitle"
            required
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Fix the login redirect bug"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="taskDescription">Description</Label>
          <Textarea
            id="taskDescription"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional details"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="taskType">Type</Label>
            <Select id="taskType" value={type} onChange={(e) => setType(e.target.value as TaskType)}>
              {Object.values(TaskType).map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="taskPriority">Priority</Label>
            <Select
              id="taskPriority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
            >
              {Object.values(TaskPriority).map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </Select>
          </div>
        </div>
        {user && (
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={assignToMe}
              onChange={(e) => setAssignToMe(e.target.checked)}
              className="h-4 w-4 rounded border-border accent-accent"
            />
            Assign to me
          </label>
        )}
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            Create task
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
