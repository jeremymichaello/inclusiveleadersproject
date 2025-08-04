interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class ResponseCache {
  private cache = new Map<string, CacheEntry<any>>();
  private readonly DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes

  set<T>(key: string, data: T, ttl?: number): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttl || this.DEFAULT_TTL
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    const isExpired = Date.now() - entry.timestamp > entry.ttl;
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }

    return entry.data as T;
  }

  invalidate(pattern?: string): void {
    if (!pattern) {
      this.cache.clear();
      return;
    }

    // Invalidate keys matching pattern
    const keysToDelete: string[] = [];
    Array.from(this.cache.keys()).forEach(key => {
      if (key.includes(pattern)) {
        keysToDelete.push(key);
      }
    });
    keysToDelete.forEach(key => this.cache.delete(key));
  }

  // Prefetch data for anticipated navigation
  async prefetch<T>(key: string, fetcher: () => Promise<T>, ttl?: number): Promise<void> {
    try {
      const data = await fetcher();
      this.set(key, data, ttl);
    } catch (error) {
      console.error(`Prefetch failed for ${key}:`, error);
    }
  }
}

export const responseCache = new ResponseCache();

// Cache key generators
export const cacheKeys = {
  units: () => '/api/units',
  unit: (id: string) => `/api/units/${id}`,
  modules: (unitId: string) => `/api/units/${unitId}/modules`,
  module: (id: string) => `/api/modules/${id}`,
  userProgress: (unitId?: string) => unitId ? `/api/progress/user/${unitId}` : '/api/progress/user',
  teamMembers: (teamId: string) => `/api/teams/${teamId}/members`,
  leadershipProfile: () => '/api/profile/leadership'
};