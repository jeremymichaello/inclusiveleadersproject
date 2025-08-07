/**
 * Advanced Performance Monitoring System
 * Tracks and optimizes application performance with Victorian elegance
 */

import React, { useEffect } from 'react';

interface PerformanceMetrics {
  renderTime: number;
  componentCount: number;
  memoryUsage: number;
  fps: number;
  loadTime: number;
  apiCalls: number;
  cacheHits: number;
  cacheMisses: number;
}

interface ComponentMetrics {
  name: string;
  renderCount: number;
  averageRenderTime: number;
  lastRenderTime: number;
  props: any;
}

class PerformanceMonitor {
  private metrics: PerformanceMetrics = {
    renderTime: 0,
    componentCount: 0,
    memoryUsage: 0,
    fps: 60,
    loadTime: 0,
    apiCalls: 0,
    cacheHits: 0,
    cacheMisses: 0
  };

  private componentMetrics: Map<string, ComponentMetrics> = new Map();
  private fpsFrames: number[] = [];
  private lastFrameTime: number = performance.now();
  private observers: Set<(metrics: PerformanceMetrics) => void> = new Set();
  private performanceThresholds = {
    renderTime: 16, // 60fps target
    memoryUsage: 50 * 1024 * 1024, // 50MB
    fps: 30, // Minimum acceptable FPS
    apiResponseTime: 1000 // 1 second
  };

  constructor() {
    this.initializeMonitoring();
  }

  private initializeMonitoring() {
    // Monitor FPS
    this.monitorFPS();
    
    // Monitor memory if available
    if ('memory' in performance) {
      this.monitorMemory();
    }

    // Monitor page visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pauseMonitoring();
      } else {
        this.resumeMonitoring();
      }
    });

    // Victorian-themed performance warnings
    this.setupPerformanceWarnings();
  }

  private monitorFPS() {
    const measureFPS = () => {
      const now = performance.now();
      const delta = now - this.lastFrameTime;
      const fps = 1000 / delta;
      
      this.fpsFrames.push(fps);
      if (this.fpsFrames.length > 60) {
        this.fpsFrames.shift();
      }
      
      this.metrics.fps = Math.round(
        this.fpsFrames.reduce((a, b) => a + b, 0) / this.fpsFrames.length
      );
      
      this.lastFrameTime = now;
      
      if (this.metrics.fps < this.performanceThresholds.fps) {
        this.handlePerformanceIssue('fps', this.metrics.fps);
      }
      
      requestAnimationFrame(measureFPS);
    };
    
    requestAnimationFrame(measureFPS);
  }

  private monitorMemory() {
    setInterval(() => {
      if ('memory' in performance) {
        const memoryInfo = (performance as any).memory;
        this.metrics.memoryUsage = memoryInfo.usedJSHeapSize;
        
        if (this.metrics.memoryUsage > this.performanceThresholds.memoryUsage) {
          this.handlePerformanceIssue('memory', this.metrics.memoryUsage);
        }
      }
    }, 5000);
  }

  private setupPerformanceWarnings() {
    // Create Victorian-styled performance indicator
    const indicator = document.createElement('div');
    indicator.id = 'performance-indicator';
    indicator.style.cssText = `
      position: fixed;
      top: 10px;
      right: 10px;
      padding: 8px 12px;
      background: rgba(255, 248, 230, 0.95);
      border: 2px solid #8B4513;
      border-radius: 8px;
      font-family: 'Playfair Display', serif;
      font-size: 12px;
      color: #5D2E0F;
      z-index: 10000;
      display: none;
      box-shadow: 0 2px 8px rgba(139, 69, 19, 0.3);
      transition: all 0.3s ease;
    `;
    
    if (process.env.NODE_ENV === 'development') {
      document.body.appendChild(indicator);
    }
  }

  private handlePerformanceIssue(type: string, value: number) {
    const messages = {
      fps: `The Victorian machinery stutters at ${value} FPS`,
      memory: `Memory consumption exceeds proper bounds: ${(value / 1024 / 1024).toFixed(2)}MB`,
      renderTime: `Rendering requires ${value}ms - exceeding optimal performance`,
      api: `API response delayed by ${value}ms`
    };

    if (process.env.NODE_ENV === 'development') {
      const indicator = document.getElementById('performance-indicator');
      if (indicator) {
        indicator.textContent = messages[type as keyof typeof messages] || 'Performance issue detected';
        indicator.style.display = 'block';
        indicator.style.borderColor = value > this.performanceThresholds[type as keyof typeof this.performanceThresholds] * 1.5 ? '#DC2626' : '#F59E0B';
        
        setTimeout(() => {
          indicator.style.display = 'none';
        }, 3000);
      }
    }
  }

  public trackComponentRender(componentName: string, renderTime: number, props?: any) {
    const existing = this.componentMetrics.get(componentName) || {
      name: componentName,
      renderCount: 0,
      averageRenderTime: 0,
      lastRenderTime: 0,
      props
    };

    existing.renderCount++;
    existing.lastRenderTime = renderTime;
    existing.averageRenderTime = 
      (existing.averageRenderTime * (existing.renderCount - 1) + renderTime) / existing.renderCount;

    this.componentMetrics.set(componentName, existing);

    if (renderTime > this.performanceThresholds.renderTime) {
      this.handlePerformanceIssue('renderTime', renderTime);
    }
  }

  public trackAPICall(endpoint: string, responseTime: number, cached: boolean = false) {
    this.metrics.apiCalls++;
    if (cached) {
      this.metrics.cacheHits++;
    } else {
      this.metrics.cacheMisses++;
    }

    if (responseTime > this.performanceThresholds.apiResponseTime) {
      this.handlePerformanceIssue('api', responseTime);
    }
  }

  public getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  public getComponentMetrics(): ComponentMetrics[] {
    return Array.from(this.componentMetrics.values())
      .sort((a, b) => b.averageRenderTime - a.averageRenderTime);
  }

  public subscribe(callback: (metrics: PerformanceMetrics) => void) {
    this.observers.add(callback);
    return () => this.observers.delete(callback);
  }

  private notifyObservers() {
    this.observers.forEach(callback => callback(this.getMetrics()));
  }

  private pauseMonitoring() {
    // Pause intensive monitoring when page is hidden
    this.fpsFrames = [];
  }

  private resumeMonitoring() {
    // Resume monitoring when page is visible
    this.lastFrameTime = performance.now();
  }

  public reset() {
    this.metrics = {
      renderTime: 0,
      componentCount: 0,
      memoryUsage: 0,
      fps: 60,
      loadTime: 0,
      apiCalls: 0,
      cacheHits: 0,
      cacheMisses: 0
    };
    this.componentMetrics.clear();
    this.fpsFrames = [];
  }

  // Optimize heavy operations
  public debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }

  public throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
  ): (...args: Parameters<T>) => void {
    let inThrottle: boolean;
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // Memoization for expensive computations
  public memoize<T extends (...args: any[]) => any>(
    func: T,
    resolver?: (...args: Parameters<T>) => string
  ): T {
    const cache = new Map<string, ReturnType<T>>();
    
    return ((...args: Parameters<T>) => {
      const key = resolver ? resolver(...args) : JSON.stringify(args);
      
      if (cache.has(key)) {
        this.metrics.cacheHits++;
        return cache.get(key);
      }
      
      this.metrics.cacheMisses++;
      const result = func(...args);
      cache.set(key, result);
      
      // Limit cache size
      if (cache.size > 100) {
        const firstKey = cache.keys().next().value;
        cache.delete(firstKey);
      }
      
      return result;
    }) as T;
  }
}

// Singleton instance
const performanceMonitor = new PerformanceMonitor();

// React Hook for performance monitoring
export function usePerformanceMonitor(componentName: string) {
  const startTime = performance.now();
  
  return {
    trackRender: (props?: any) => {
      const renderTime = performance.now() - startTime;
      performanceMonitor.trackComponentRender(componentName, renderTime, props);
    },
    trackAPI: (endpoint: string, responseTime: number, cached?: boolean) => {
      performanceMonitor.trackAPICall(endpoint, responseTime, cached);
    }
  };
}

// HOC for automatic performance tracking
export function withPerformanceTracking<P extends object>(
  Component: React.ComponentType<P>,
  componentName?: string
): React.ComponentType<P> {
  const name = componentName || Component.displayName || Component.name || 'Unknown';
  
  return (props: P) => {
    const { trackRender } = usePerformanceMonitor(name);
    
    useEffect(() => {
      trackRender(props);
    });
    
    return React.createElement(Component, props);
  };
}

export default performanceMonitor;