'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/use-auth';
import { useOrganization } from '@/hooks/use-organization';
import { organizationsApi } from '@/lib/api/organizations';
import { getErrorMessage } from '@/lib/api/errors';
import { cn } from '@/lib/utils';

type Step = 'account' | 'organization';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const { refresh, setCurrentOrganization } = useOrganization();

  const [step, setStep] = useState<Step>('account');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [orgName, setOrgName] = useState('');

  async function handleAccountSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setIsSubmitting(true);
    try {
      await register({ email, password, firstName, lastName });
      setStep('organization');
    } catch (err) {
      setError(getErrorMessage(err, 'Could not create your account'));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleOrganizationSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const organization = await organizationsApi.create({ name: orgName });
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
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
        <p className="text-sm text-muted">
          {step === 'account' ? 'Start with a few details about you' : 'Now set up your workspace'}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <StepDot active={step === 'account'} done={step === 'organization'} label="1" />
        <div className="h-px flex-1 bg-border" />
        <StepDot active={step === 'organization'} done={false} label="2" />
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {step === 'account' ? (
        <form onSubmit={handleAccountSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="firstName">First name</Label>
              <Input
                id="firstName"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Ada"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lastName">Last name</Label>
              <Input
                id="lastName"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Lovelace"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="confirmPassword">Confirm password</Label>
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
            Continue
          </Button>
        </form>
      ) : (
        <form onSubmit={handleOrganizationSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="orgName">Organization name</Label>
            <Input
              id="orgName"
              required
              autoFocus
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              placeholder="Acme Inc."
            />
            <p className="text-xs text-muted">You can invite teammates once your workspace is ready.</p>
          </div>
          <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
            Create workspace
          </Button>
        </form>
      )}

      {step === 'account' && (
        <p className="text-center text-sm text-muted">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-accent hover:underline">
            Sign in
          </Link>
        </p>
      )}
    </div>
  );
}

function StepDot({ active, done, label }: { active: boolean; done: boolean; label: string }) {
  return (
    <div
      className={cn(
        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium',
        done && 'bg-accent text-accent-foreground',
        active && !done && 'bg-accent/15 text-accent ring-2 ring-accent/40',
        !active && !done && 'bg-surface-hover text-muted',
      )}
    >
      {done ? <Check className="h-3.5 w-3.5" /> : label}
    </div>
  );
}
