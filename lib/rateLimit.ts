const buckets = new Map<string, number[]>();

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSec?: number;
}

/**
 * In-memory sliding-window rate limiter. Suitable for single-instance
 * deployments; swap for a shared store (Redis) when scaling horizontally.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - windowMs;
  const hits = (buckets.get(key) ?? []).filter((t) => t > windowStart);

  if (hits.length >= limit) {
    const retryAfterSec = Math.ceil((hits[0] + windowMs - now) / 1000);
    return { allowed: false, retryAfterSec };
  }

  hits.push(now);
  buckets.set(key, hits);
  return { allowed: true };
}

/** Best-effort client IP from a Next.js request. */
export function clientIp(
  headers: Headers,
  fallback: string = "unknown"
): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return headers.get("x-real-ip") ?? fallback;
}

/** Prune stale buckets periodically to avoid unbounded memory growth. */
export function startBucketPruner(windowMs: number, intervalMs: number = 60_000) {
  const timer = setInterval(() => {
    const now = Date.now();
    for (const [key, times] of buckets) {
      const remaining = times.filter((t) => t > now - windowMs);
      if (remaining.length === 0) buckets.delete(key);
      else buckets.set(key, remaining);
    }
  }, intervalMs);
  timer.unref?.();
  return timer;
}