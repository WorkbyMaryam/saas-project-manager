'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { organizationsApi } from '@/lib/api/organizations';
import type { OrganizationWithRole } from '@/types/api';
import { useAuth } from './use-auth';

const CURRENT_ORG_KEY = 'saas_pm_current_org_id';

interface OrganizationContextValue {
  organizations: OrganizationWithRole[];
  currentOrganization: OrganizationWithRole | null;
  isLoading: boolean;
  setCurrentOrganization: (organization: OrganizationWithRole) => void;
  refresh: () => Promise<void>;
}

const OrganizationContext = createContext<OrganizationContextValue | null>(null);

export function OrganizationProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [organizations, setOrganizations] = useState<OrganizationWithRole[]>([]);
  const [currentOrganization, setCurrentOrganizationState] =
    useState<OrganizationWithRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const setCurrentOrganization = useCallback((organization: OrganizationWithRole) => {
    setCurrentOrganizationState(organization);
    localStorage.setItem(CURRENT_ORG_KEY, organization.id);
  }, []);

  const load = useCallback(async () => {
    const orgs = await organizationsApi.findAll();
    setOrganizations(orgs);

    const savedId = localStorage.getItem(CURRENT_ORG_KEY);
    const restored = orgs.find((org) => org.id === savedId);
    setCurrentOrganizationState(restored ?? orgs[0] ?? null);
  }, []);

  useEffect(() => {
    if (!user) {
      setOrganizations([]);
      setCurrentOrganizationState(null);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    load().finally(() => setIsLoading(false));
  }, [user, load]);

  return (
    <OrganizationContext.Provider
      value={{ organizations, currentOrganization, isLoading, setCurrentOrganization, refresh: load }}
    >
      {children}
    </OrganizationContext.Provider>
  );
}

export function useOrganization() {
  const context = useContext(OrganizationContext);
  if (!context) {
    throw new Error('useOrganization must be used within an OrganizationProvider');
  }
  return context;
}
