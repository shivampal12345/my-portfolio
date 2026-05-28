'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export async function adminApiRequest<T = unknown>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof data?.error === 'string' ? data.error : 'Request failed';
    throw new Error(message);
  }

  return data as T;
}

export function useAdminAuth(redirectTo: string | null = '/admin') {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;

    adminApiRequest('/api/admin/me')
      .then(() => {
        if (active) {
          setIsAuthenticated(true);
        }
      })
      .catch(() => {
        if (active) {
          setIsAuthenticated(false);
          if (redirectTo) {
            router.replace(redirectTo);
          }
        }
      })
      .finally(() => {
        if (active) {
          setChecking(false);
        }
      });

    return () => {
      active = false;
    };
  }, [redirectTo, router]);

  return { checking, isAuthenticated, setIsAuthenticated };
}

export async function logoutAdmin() {
  await adminApiRequest('/api/admin/logout', { method: 'POST' }).catch(() => undefined);
}
