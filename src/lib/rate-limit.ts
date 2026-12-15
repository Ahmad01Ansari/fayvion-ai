const store = new Map<string, number[]>();

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

/**
 * Simple sliding-window in-memory rate limiter.
 * Returns { allowed: true } or { allowed: false, retryAfterSeconds }.
 */
export function checkRateLimit(
  key: string,
  limit = 10,
  windowMs = 60_000
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - windowMs;
  const timestamps = (store.get(key) || []).filter((ts) => ts > windowStart);

  if (timestamps.length >= limit) {
    const oldest = timestamps[0] || now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    store.set(key, timestamps);

    return { allowed: false, retryAfterSeconds };
  }

  timestamps.push(now);
  store.set(key, timestamps);

  // Periodic cleanup to avoid unbounded memory growth
  if (store.size > 5000) {
    for (const [k, list] of store.entries()) {
      const fresh = list.filter((ts) => ts > windowStart);

      if (fresh.length === 0) store.delete(k);
      else store.set(k, fresh);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
