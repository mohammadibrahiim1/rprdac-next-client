import { createAppApiError } from '@/lib/api/api-error';
import { API_PROXY_BASE } from './api-config';

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  turnstileToken?: string;
  headers?: HeadersInit;
}

export async function apiRequest<T>(
  endpoint: string,
  {
    method = 'GET',
    body,
    turnstileToken,
    headers: customHeaders,
  }: ApiRequestOptions = {},
): Promise<T> {
  const headers = new Headers(customHeaders);
  headers.set('Accept', 'application/json');

  const xsrf = getCookie('XSRF-TOKEN');
  if (xsrf && !headers.has('x-xsrf-token')) {
    headers.set('x-xsrf-token', xsrf);
  }
  if (turnstileToken) {
    headers.set('x-turnstile-token', turnstileToken);
  }

  let payload: BodyInit | undefined;
  if (body instanceof FormData) {
    payload = body;
  } else if (body !== undefined) {
    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    payload = JSON.stringify(body);
  }

  const normalizedEndpoint = endpoint.startsWith('/')
    ? endpoint
    : `/${endpoint}`;
  const res = await fetch(`${API_PROXY_BASE}${normalizedEndpoint}`, {
    method,
    headers,
    body: payload,
    credentials: 'include',
    cache: 'no-store',
  });

  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await res.json().catch(() => null)
    : await res.text().catch(() => null);

  if (!res.ok) {
    const message =
      typeof data === 'object' && data !== null && 'message' in data
        ? String((data as { message?: unknown }).message || 'Request failed')
        : 'Request failed';
    const code =
      typeof data === 'object' && data !== null && 'code' in data
        ? String((data as { code?: unknown }).code)
        : undefined;

    throw createAppApiError(message, res.status, code);
  }

  return data as T;
}
