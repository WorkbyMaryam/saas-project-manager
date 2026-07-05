import { cn } from '@/lib/utils';
import type { User } from '@/types/api';

function getInitials(user: Pick<User, 'firstName' | 'lastName' | 'email'>): string {
  if (user.firstName || user.lastName) {
    return `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase();
  }
  return user.email.slice(0, 2).toUpperCase();
}

const sizeStyles = {
  sm: 'h-6 w-6 text-[10px]',
  md: 'h-8 w-8 text-xs',
  lg: 'h-10 w-10 text-sm',
};

interface AvatarProps {
  user: Pick<User, 'firstName' | 'lastName' | 'email'>;
  size?: keyof typeof sizeStyles;
  className?: string;
}

export function Avatar({ user, size = 'md', className }: AvatarProps) {
  return (
    <div
      title={user.firstName ? `${user.firstName} ${user.lastName ?? ''}`.trim() : user.email}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-accent/15 font-semibold text-accent ring-2 ring-surface',
        sizeStyles[size],
        className,
      )}
    >
      {getInitials(user)}
    </div>
  );
}
