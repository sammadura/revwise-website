import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 8000;

function appOrigin(): string {
  return (process.env.REVWISE_APP_ORIGIN || 'https://app.revwise.us').replace(/\/$/, '');
}

function noStoreJson(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

function sameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ token: string }> },
) {
  const { token } = await context.params;
  if (!token || token.length > 128) {
    return noStoreJson({ status: 'invalid' }, 200);
  }

  try {
    const upstream = await fetch(
      `${appOrigin()}/public/sms-verify/${encodeURIComponent(token)}`,
      { cache: 'no-store' },
    );
    const data = await upstream.json().catch(() => ({ status: 'invalid' }));
    return noStoreJson(data, upstream.status);
  } catch {
    return noStoreJson({ error: 'Could not reach verification service.' }, 502);
  }
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ token: string }> },
) {
  if (!sameOrigin(request)) {
    return noStoreJson({ error: 'Forbidden.' }, 403);
  }

  const { token } = await context.params;
  if (!token || token.length > 128) {
    return noStoreJson({ error: 'This verification link is invalid or expired.' }, 404);
  }

  let raw: string;
  try {
    raw = await request.text();
    if (!raw || raw.length > MAX_BODY_BYTES) {
      return noStoreJson({ error: 'Invalid request.' }, 400);
    }
    // Validate JSON shape without logging any fields (request contains EIN).
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return noStoreJson({ error: 'Invalid request.' }, 400);
    }
  } catch {
    return noStoreJson({ error: 'Invalid request.' }, 400);
  }

  try {
    const upstream = await fetch(
      `${appOrigin()}/public/sms-verify/${encodeURIComponent(token)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(request.headers.get('x-forwarded-for')
            ? { 'x-forwarded-for': request.headers.get('x-forwarded-for') as string }
            : {}),
        },
        body: raw,
        cache: 'no-store',
      },
    );
    const data = await upstream.json().catch(() => ({
      error: 'Could not complete registration. Please call or text Sam at 773-697-6333.',
    }));
    return noStoreJson(data, upstream.status);
  } catch {
    return noStoreJson(
      { error: 'Could not reach carrier registration right now. Please call or text Sam at 773-697-6333.' },
      502,
    );
  }
}
