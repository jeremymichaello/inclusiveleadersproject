interface PendingRequest {
  promise: Promise<any>;
  timestamp: number;
}

class RequestDeduplicator {
  private pendingRequests = new Map<string, PendingRequest>();
  private readonly CACHE_DURATION = 5000; // 5 seconds

  async deduplicate<T>(
    key: string,
    requestFn: () => Promise<T>
  ): Promise<T> {
    // Check if we have a pending request
    const pending = this.pendingRequests.get(key);
    
    if (pending && Date.now() - pending.timestamp < this.CACHE_DURATION) {
      return pending.promise as Promise<T>;
    }

    // Create new request
    const promise = requestFn()
      .then(result => {
        // Clean up after successful completion
        setTimeout(() => {
          if (this.pendingRequests.get(key)?.timestamp === pending?.timestamp) {
            this.pendingRequests.delete(key);
          }
        }, this.CACHE_DURATION);
        return result;
      })
      .catch(error => {
        // Clean up immediately on error
        this.pendingRequests.delete(key);
        throw error;
      });

    this.pendingRequests.set(key, {
      promise,
      timestamp: Date.now()
    });

    return promise;
  }

  clear(pattern?: string): void {
    if (!pattern) {
      this.pendingRequests.clear();
      return;
    }

    Array.from(this.pendingRequests.keys()).forEach(key => {
      if (key.includes(pattern)) {
        this.pendingRequests.delete(key);
      }
    });
  }
}

export const requestDeduplicator = new RequestDeduplicator();

// Optimized fetch wrapper with deduplication
export async function dedupeFetch(
  url: string,
  options?: RequestInit
): Promise<Response> {
  const key = `${options?.method || 'GET'}:${url}`;
  
  return requestDeduplicator.deduplicate(key, () => fetch(url, options));
}