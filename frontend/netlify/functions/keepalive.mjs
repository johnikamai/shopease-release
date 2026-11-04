export const schedule = "*/5 * * * *"

export default async () => {
  const configured = process.env.GATEWAY_HEALTH_URL;
  if (!configured) return new Response(null, { status: 204 });
  try {
    const url = new URL(configured);
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash ||
        url.pathname !== '/actuator/health' || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(url.hostname) || url.port === '8087') {
      return new Response('Invalid Gateway health configuration', { status: 503 });
    }
    const res = await fetch(url.href, { signal: AbortSignal.timeout(15000) });
    return new Response(`Gateway ${res.status}`, { status: res.ok ? 200 : 503 });
  } catch {
    return new Response('Gateway unreachable', { status: 503 });
  }
}
