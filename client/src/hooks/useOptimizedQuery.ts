import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { responseCache, cacheKeys } from "@/lib/cache";

interface OptimizedQueryOptions<T> extends Omit<UseQueryOptions<T>, 'queryFn'> {
  cacheTime?: number;
  prefetchRelated?: Array<{
    key: string | string[];
    fetcher: () => Promise<any>;
  }>;
}

export function useOptimizedQuery<T>(
  queryKey: string | string[],
  fetcher: () => Promise<T>,
  options?: OptimizedQueryOptions<T>
) {
  const key = Array.isArray(queryKey) ? queryKey.join('/') : queryKey;
  
  return useQuery<T>({
    queryKey: Array.isArray(queryKey) ? queryKey : [queryKey],
    queryFn: async () => {
      // Check cache first
      const cached = responseCache.get<T>(key);
      if (cached) {
        // Prefetch related data in background
        if (options?.prefetchRelated) {
          options.prefetchRelated.forEach(({ key: prefetchKey, fetcher }) => {
            const cacheKey = Array.isArray(prefetchKey) ? prefetchKey.join('/') : prefetchKey;
            responseCache.prefetch(cacheKey, fetcher, options.cacheTime);
          });
        }
        return cached;
      }

      // Fetch fresh data
      const data = await fetcher();
      
      // Cache the response
      responseCache.set(key, data, options?.cacheTime);
      
      // Prefetch related data
      if (options?.prefetchRelated) {
        options.prefetchRelated.forEach(({ key: prefetchKey, fetcher }) => {
          const cacheKey = Array.isArray(prefetchKey) ? prefetchKey.join('/') : prefetchKey;
          responseCache.prefetch(cacheKey, fetcher, options.cacheTime);
        });
      }
      
      return data;
    },
    ...options
  });
}

// Prefetch hook for navigation
export function usePrefetch() {
  return {
    prefetchUnit: (unitId: string) => {
      responseCache.prefetch(
        cacheKeys.modules(unitId),
        () => fetch(`/api/units/${unitId}/modules`).then(r => r.json())
      );
      responseCache.prefetch(
        cacheKeys.userProgress(unitId),
        () => fetch(`/api/progress/user/${unitId}`).then(r => r.json())
      );
    },
    prefetchModule: (moduleId: string) => {
      responseCache.prefetch(
        cacheKeys.module(moduleId),
        () => fetch(`/api/modules/${moduleId}`).then(r => r.json())
      );
    }
  };
}