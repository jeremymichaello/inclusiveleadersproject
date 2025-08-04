import { useCallback, useEffect, useRef, useState } from 'react';

// Debounce hook for optimizing input handlers
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Throttle hook for rate-limiting function calls
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const lastRun = useRef(Date.now());
  const timeout = useRef<NodeJS.Timeout>();

  return useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();
      const timeSinceLastRun = now - lastRun.current;

      if (timeSinceLastRun >= delay) {
        lastRun.current = now;
        return callback(...args);
      } else {
        clearTimeout(timeout.current);
        timeout.current = setTimeout(() => {
          lastRun.current = Date.now();
          callback(...args);
        }, delay - timeSinceLastRun);
      }
    },
    [callback, delay]
  ) as T;
}

// Optimized search input component
export function useOptimizedSearch(
  initialValue: string = '',
  searchDelay: number = 300
) {
  const [value, setValue] = useState(initialValue);
  const debouncedValue = useDebounce(value, searchDelay);
  
  return {
    value,
    debouncedValue,
    setValue,
    isPending: value !== debouncedValue
  };
}

// Infinite scroll optimization
export function useInfiniteScroll(
  callback: () => void,
  options?: {
    threshold?: number;
    root?: Element | null;
    rootMargin?: string;
  }
) {
  const observer = useRef<IntersectionObserver>();
  
  const lastElementRef = useCallback(
    (node: HTMLElement | null) => {
      if (observer.current) observer.current.disconnect();
      
      observer.current = new IntersectionObserver(
        entries => {
          if (entries[0].isIntersecting) {
            callback();
          }
        },
        {
          threshold: options?.threshold || 0.1,
          root: options?.root || null,
          rootMargin: options?.rootMargin || '20px'
        }
      );
      
      if (node) observer.current.observe(node);
    },
    [callback, options]
  );
  
  return lastElementRef;
}