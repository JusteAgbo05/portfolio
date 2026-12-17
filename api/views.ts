import type { IncomingMessage, ServerResponse } from 'node:http';

interface ApiResponse extends ServerResponse {
  status(statusCode: number): ApiResponse;
  json(payload: unknown): ApiResponse;
}

const VISITOR_COOKIE = 'portfolio_visitor';
const VIEW_KEY = 'portfolio:views';

export default async function handler(request: IncomingMessage, response: ApiResponse) {
  response.setHeader('Cache-Control', 'no-store');

  if (request.method !== 'GET') {
    return response.status(405).json({ error: 'Method not allowed' });
  }

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!redisUrl || !redisToken) {
    return response.status(503).json({ error: 'View counter is not configured' });
  }

  const cookies = request.headers.cookie ?? '';
  const alreadyCounted = cookies
    .split(';')
    .some((cookie) => cookie.trim().startsWith(`${VISITOR_COOKIE}=`));
  const command = alreadyCounted ? 'get' : 'incr';
  const endpoint = `${redisUrl.replace(/\/+$/, '')}/${command}/${encodeURIComponent(VIEW_KEY)}`;

  try {
    const redisResponse = await fetch(endpoint, {
      headers: { Authorization: `Bearer ${redisToken}` },
    });

    if (!redisResponse.ok) {
      return response.status(502).json({ error: 'View counter unavailable' });
    }

    const payload = (await redisResponse.json()) as { result?: number | string | null };
    const views = Number(payload.result ?? 0);

    if (!Number.isSafeInteger(views) || views < 0) {
      return response.status(502).json({ error: 'Invalid view counter response' });
    }

    if (!alreadyCounted) {
      const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
      response.setHeader(
        'Set-Cookie',
        `${VISITOR_COOKIE}=1; Max-Age=86400; Path=/; HttpOnly; SameSite=Lax${secure}`,
      );
    }

    return response.status(200).json({ views });
  } catch {
    return response.status(502).json({ error: 'View counter unavailable' });
  }
}