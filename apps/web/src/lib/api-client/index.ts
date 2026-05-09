const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

let onUnauthorized: (() => void) | null = null;

export function setUnauthorizedHandler(handler: () => void) {
  onUnauthorized = handler;
}

async function fetchJson<T>(path: string, options?: RequestInit): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options?.headers as Record<string, string> || {}),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401) {
    if (onUnauthorized) onUnauthorized();
    throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.');
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Bir hata oluştu.' }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  return res.json();
}

export const apiClient = {
  get: <T,>(path: string) => fetchJson<T>(path, { method: 'GET' }),
  post: <T,>(path: string, body: unknown) =>
    fetchJson<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  patch: <T,>(path: string, body: unknown) =>
    fetchJson<T>(path, { method: 'PATCH', body: JSON.stringify(body) }),
  del: <T,>(path: string) => fetchJson<T>(path, { method: 'DELETE' }),
};
