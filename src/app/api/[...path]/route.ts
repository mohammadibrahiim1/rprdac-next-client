import { BACKEND_API_URL, resolveBackendPath } from '@/lib/api/api-config';
import { NextRequest, NextResponse } from 'next/server';
// import { BACKEND_API_URL, resolveBackendPath } from '@/lib/api-config';

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

async function handleProxy(req: NextRequest, context: RouteContext) {
  const { path } = await context.params;
  const segments = Array.isArray(path) ? path : [];
  const clientPath = `/${segments.join('/')}`;
  const backendPath = resolveBackendPath(clientPath);
  const targetUrl = `${BACKEND_API_URL}${backendPath}${req.nextUrl.search}`;

  const headers = new Headers({ Accept: 'application/json' });
  for (const key of [
    'cookie',
    'authorization',
    'x-xsrf-token',
    'x-turnstile-token',
  ]) {
    const val = req.headers.get(key);
    if (val) headers.set(key, val);
  }

  if (!headers.get('x-xsrf-token')) {
    const cookieXsrf = req.cookies.get('XSRF-TOKEN')?.value;
    if (cookieXsrf) headers.set('x-xsrf-token', cookieXsrf);
  }

  let body: BodyInit | undefined;
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    const contentType = req.headers.get('content-type') || '';
    if (contentType.includes('multipart/form-data')) {
      body = await req.formData();
    } else {
      const rawBody = await req.text();
      if (rawBody) {
        body = rawBody;
        headers.set('Content-Type', contentType || 'application/json');
      }
    }
  }

  try {
    const upstream = await fetch(targetUrl, {
      method: req.method,
      headers,
      body,
      cache: 'no-store',
    });

    const responseText = await upstream.text();
    const response = new NextResponse(responseText, {
      status: upstream.status,
      headers: {
        'Content-Type':
          upstream.headers.get('content-type') || 'application/json',
      },
    });

    const withCookies = upstream.headers as Headers & {
      getSetCookie?: () => string[];
    };
    const setCookies =
      typeof withCookies.getSetCookie === 'function'
        ? withCookies.getSetCookie()
        : [];

    if (setCookies.length > 0) {
      for (const cookie of setCookies) {
        response.headers.append('set-cookie', cookie);
      }
    } else {
      const singleCookie = upstream.headers.get('set-cookie');
      if (singleCookie) {
        response.headers.set('set-cookie', singleCookie);
      }
    }

    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: 'Unable to reach backend server' },
      { status: 502 },
    );
  }
}

export const GET = handleProxy;
export const POST = handleProxy;
export const PATCH = handleProxy;
export const PUT = handleProxy;
export const DELETE = handleProxy;
