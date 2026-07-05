'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useOrganization } from '@/hooks/use-organization';
import { organizationsApi } from '@/lib/api/organizations';
import { getErrorMessage } from '@/lib/api/errors';

export default function NewOrganizationPage() {
  const router = useRouter();
  const { refresh, setCurrentOrganization } = useOrganization();
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const organization = await organizationsApi.create({ name });
      await refresh();
      setCurrentOrganization({ ...organization, role: 'OWNER' });
      router.push('/dashboard');
    } catch (err) {
      setError(getErrorMessage(err, 'Could not create your organization'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md p-6 sm:p-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Create a new workspace</CardTitle>
          <CardDescription>Spin up a separate organization to keep projects isolated.</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="orgName">Workspace name</Label>
              <Input
                id="orgName"
                required
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Acme Inc."
              />
            </div>
            <Button type="submit" className="w-full" isLoading={isSubmitting}>
              Create workspace
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
