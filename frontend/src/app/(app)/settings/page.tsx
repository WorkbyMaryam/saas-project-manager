'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/use-auth';
import { useOrganization } from '@/hooks/use-organization';

export default function SettingsPage() {
  const { user } = useAuth();
  const { currentOrganization } = useOrganization();

  if (!user) return null;

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6 sm:p-10">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Your personal account details.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Avatar user={user} size="lg" />
          <div>
            <p className="font-medium text-foreground">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workspace</CardTitle>
          <CardDescription>Details about the organization you&apos;re viewing.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentOrganization ? (
            <>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Name</span>
                <span className="font-medium text-foreground">{currentOrganization.name}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Slug</span>
                <span className="font-mono text-foreground">{currentOrganization.slug}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Your role</span>
                <Badge variant="accent">{currentOrganization.role}</Badge>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted">No workspace selected.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
