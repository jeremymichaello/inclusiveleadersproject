import { responseCache } from './cache';
import { requestDeduplicator } from './requestDeduplication';
import { performanceMonitor } from './performance';

interface ApiOptions extends RequestInit {
  retry?: number;
  retryDelay?: number;
  useCache?: boolean;
  cacheTTL?: number;
  deduplicate?: boolean;
}

class OptimizedApiClient {
  private baseUrl = '';
  
  async request<T>(
    url: string,
    options: ApiOptions = {}
  ): Promise<T> {
    const {
      retry = 3,
      retryDelay = 1000,
      useCache = true,
      cacheTTL,
      deduplicate = true,
      ...fetchOptions
    } = options;

    const fullUrl = this.baseUrl + url;
    const cacheKey = `${fetchOptions.method || 'GET'}:${fullUrl}`;

    // Check cache first for GET requests
    if (useCache && (!fetchOptions.method || fetchOptions.method === 'GET')) {
      const cached = responseCache.get<T>(cacheKey);
      if (cached) return cached;
    }

    // Deduplicate concurrent requests
    const performRequest = async () => {
      const measureEnd = performanceMonitor.measureRender(`api:${url}`);
      
      try {
        let lastError: Error | null = null;
        
        for (let attempt = 0; attempt < retry; attempt++) {
          try {
            const response = await fetch(fullUrl, {
              ...fetchOptions,
              headers: {
                'Content-Type': 'application/json',
                ...fetchOptions.headers,
              }
            });

            if (!response.ok) {
              if (response.status === 401) {
                // Let auth handler deal with this
                throw new Error('Unauthorized');
              }
              throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            
            // Cache successful responses
            if (useCache && (!fetchOptions.method || fetchOptions.method === 'GET')) {
              responseCache.set(cacheKey, data, cacheTTL);
            }
            
            return data as T;
          } catch (error) {
            lastError = error as Error;
            
            // Don't retry on client errors
            if (error instanceof Error && error.message.includes('401')) {
              throw error;
            }
            
            // Wait before retrying
            if (attempt < retry - 1) {
              await new Promise(resolve => 
                setTimeout(resolve, retryDelay * Math.pow(2, attempt))
              );
            }
          }
        }
        
        throw lastError || new Error('Request failed');
      } finally {
        measureEnd();
      }
    };

    if (deduplicate) {
      return requestDeduplicator.deduplicate(cacheKey, performRequest);
    }
    
    return performRequest();
  }

  // Convenience methods
  get<T>(url: string, options?: ApiOptions): Promise<T> {
    return this.request<T>(url, { ...options, method: 'GET' });
  }

  post<T>(url: string, data?: any, options?: ApiOptions): Promise<T> {
    return this.request<T>(url, {
      ...options,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  put<T>(url: string, data?: any, options?: ApiOptions): Promise<T> {
    return this.request<T>(url, {
      ...options,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  delete<T>(url: string, options?: ApiOptions): Promise<T> {
    return this.request<T>(url, { ...options, method: 'DELETE' });
  }

  // Prefetch data for anticipated navigation
  prefetch(url: string, options?: ApiOptions): void {
    this.get(url, { ...options, useCache: true }).catch(() => {
      // Silently fail prefetch
    });
  }
}

export const apiClient = new OptimizedApiClient();