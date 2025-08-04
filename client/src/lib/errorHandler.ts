import { isUnauthorizedError } from "@/lib/authUtils";

export type ErrorLevel = 'error' | 'warning' | 'info';

export interface AppError {
  message: string;
  code?: string;
  level: ErrorLevel;
  details?: Record<string, any>;
  timestamp: number;
}

class ErrorHandler {
  private listeners: Array<(error: AppError) => void> = [];
  private errorQueue: AppError[] = [];
  private readonly MAX_QUEUE_SIZE = 50;

  handleError(error: unknown, context?: string): void {
    const appError = this.normalizeError(error, context);
    
    // Add to queue
    this.errorQueue.push(appError);
    if (this.errorQueue.length > this.MAX_QUEUE_SIZE) {
      this.errorQueue.shift();
    }

    // Notify listeners
    this.listeners.forEach(listener => listener(appError));

    // Log to console in development
    if (import.meta.env.DEV) {
      console.error(`[${appError.level.toUpperCase()}] ${context || 'Application'}:`, error);
    }
  }

  private normalizeError(error: unknown, context?: string): AppError {
    const timestamp = Date.now();

    if (error instanceof Error) {
      // Handle unauthorized errors
      if (isUnauthorizedError(error)) {
        return {
          message: "Your session has expired. Please log in again.",
          code: "UNAUTHORIZED",
          level: "warning",
          details: { context },
          timestamp
        };
      }

      // Handle network errors
      if (error.message.includes('fetch')) {
        return {
          message: "Network error. Please check your connection.",
          code: "NETWORK_ERROR",
          level: "error",
          details: { context, originalMessage: error.message },
          timestamp
        };
      }

      // Default error handling
      return {
        message: error.message,
        code: error.name,
        level: "error",
        details: { context, stack: error.stack },
        timestamp
      };
    }

    // Handle non-Error objects
    return {
      message: String(error),
      code: "UNKNOWN_ERROR",
      level: "error",
      details: { context, originalError: error },
      timestamp
    };
  }

  subscribe(listener: (error: AppError) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  getRecentErrors(): AppError[] {
    return [...this.errorQueue];
  }

  clearErrors(): void {
    this.errorQueue = [];
  }
}

export const errorHandler = new ErrorHandler();

// React Error Boundary helper
export function logErrorToService(error: Error, errorInfo: React.ErrorInfo): void {
  errorHandler.handleError(error, `React Error Boundary: ${errorInfo.componentStack}`);
}