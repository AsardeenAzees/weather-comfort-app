interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();

const CACHE_DURATION = 5 * 60 * 1000;

export function getCachedWeather<T>(cityId: string): T | null {
  const entry = cache.get(cityId);

  if (!entry) {
    return null;
  }

  if (Date.now() > entry.expiresAt) {
    cache.delete(cityId);
    return null;
  }

  return entry.data as T;
}

export function setCachedWeather<T>(cityId: string, data: T): void {
  cache.set(cityId, {
    data,
    expiresAt: Date.now() + CACHE_DURATION,
  });
}

export function getCacheStatus(cityId: string): string {
  const entry = cache.get(cityId);

  if (!entry) {
    return "MISS";
  }

  if (Date.now() > entry.expiresAt) {
    cache.delete(cityId);
    return "MISS";
  }

  return "HIT";
}