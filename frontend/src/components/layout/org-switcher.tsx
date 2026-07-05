'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Check, ChevronsUpDown, Plus } from 'lucide-react';
import { useOrganization } from '@/hooks/use-organization';
import { cn } from '@/lib/utils';

export function OrgSwitcher() {
  const { organizations, currentOrganization, setCurrentOrganization } = useOrganization();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-2 text-left text-sm hover:bg-surface-hover"
      >
        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent text-xs font-bold text-accent-foreground">
          {currentOrganization?.name.slice(0, 1).toUpperCase() ?? '?'}
        </div>
        <span className="flex-1 truncate font-medium">
          {currentOrganization?.name ?? 'Select workspace'}
        </span>
        <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-muted" />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-20 mt-1 rounded-lg border border-border bg-surface p-1 shadow-lg">
          {organizations.map((org) => (
            <button
              key={org.id}
              onClick={() => {
                setCurrentOrganization(org);
                setOpen(false);
              }}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-surface-hover"
            >
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-accent/15 text-[10px] font-bold text-accent">
                {org.name.slice(0, 1).toUpperCase()}
              </div>
              <span className="flex-1 truncate text-left">{org.name}</span>
              {org.id === currentOrganization?.id && <Check className="h-3.5 w-3.5 text-accent" />}
            </button>
          ))}
          <div className="my-1 h-px bg-border" />
          <Link
            href="/organizations/new"
            onClick={() => setOpen(false)}
            className={cn(
              'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted hover:bg-surface-hover hover:text-foreground',
            )}
          >
            <Plus className="h-3.5 w-3.5" />
            Create workspace
          </Link>
        </div>
      )}
    </div>
  );
}
