import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { tokenStorage } from '@/lib/auth/token-storage';
import type { AuthResponse } from '@/types/api';

declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

export const apiClient = axios.create({ baseURL: BASE_URL });

// Bare client (no interceptors) used for the refresh call itself, so a failed
// refresh can't recursively trigger another refresh attempt.
const refreshClient = axios.create({ baseURL: BASE_URL });

let refreshPromise: Promise<string> | null = null;

function performRefresh(): Promise<string> {
  const refreshToken = tokenStorage.getRefreshToken();
  if (!refreshToken) {
    return Promise.reject(new Error('No refresh token available'));
  }

  return refreshClient
    .post<AuthResponse>('/auth/refresh', { refreshToken })
    .then(({ data }) => {
      tokenStorage.setTokens(data.accessToken, data.refreshToken);
      return data.accessToken;
    });
}

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const accessToken = tokenStorage.getAccessToken();
  if (accessToken) {
    config.headers.set('Authorization', `Bearer ${accessToken}`);
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig | undefined;

    if (error.response?.status !== 401 || !originalRequest || originalRequest._retry) {
      throw error;
    }

    if (originalRequest.url === '/auth/refresh' || originalRequest.url === '/auth/login') {
      throw error;
    }

    originalRequest._retry = true;

    try {
      refreshPromise ??= performRefresh().finally(() => {
        refreshPromise = null;
      });
      const accessToken = await refreshPromise;
      originalRequest.headers.set('Authorization', `Bearer ${accessToken}`);
      return apiClient(originalRequest);
    } catch (refreshError) {
      tokenStorage.clear();
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      throw refreshError;
    }
  },
);
