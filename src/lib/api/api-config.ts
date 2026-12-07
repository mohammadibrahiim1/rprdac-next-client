import { AUTH_ENDPOINTS } from './endpoints/auth.endpoints';

const trimSlash = (value: string): string => value.replace(/\/+$/, '');

export const API_PROXY_BASE = trimSlash(
  process.env.NEXT_PUBLIC_API_PROXY_BASE || '/api',
);

export const BACKEND_API_URL = trimSlash(
  process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    'http://localhost:8000/api',
);

export function getTurnstileSiteKey(): string {
  return (
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
    process.env.NEXT_PUBLIC_API_TURNSTILE_SITE_KEY ||
    ''
  ).trim();
}

export const TURNSTILE_SITE_KEY = getTurnstileSiteKey();

export const AUTH_ROUTES = AUTH_ENDPOINTS;

export function resolveBackendPath(clientPath: string): string {
  return clientPath.startsWith('/') ? clientPath : `/${clientPath}`;
}
