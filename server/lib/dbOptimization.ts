import { NeonDatabase } from 'drizzle-orm/neon-serverless';

// Connection pool configuration for optimal performance
export const dbConfig = {
  // Connection pool settings
  poolSize: process.env.NODE_ENV === 'production' ? 20 : 5,
  connectionTimeout: 5000, // 5 seconds
  idleTimeout: 60000, // 1 minute
  maxLifetime: 1800000, // 30 minutes
  
  // Query optimization settings
  statementCacheSize: 200,
  preparedStatements: true,
  
  // SSL configuration for production
  ssl: process.env.NODE_ENV === 'production' ? {
    rejectUnauthorized: true
  } : false
};

// Query monitoring and optimization
export class QueryMonitor {
  private slowQueries: Map<string, { count: number; totalTime: number }> = new Map();
  private readonly SLOW_QUERY_THRESHOLD = 100; // ms

  async monitor<T>(
    queryName: string,
    queryFn: () => Promise<T>
  ): Promise<T> {
    const start = Date.now();
    
    try {
      const result = await queryFn();
      const duration = Date.now() - start;
      
      if (duration > this.SLOW_QUERY_THRESHOLD) {
        this.recordSlowQuery(queryName, duration);
      }
      
      return result;
    } catch (error) {
      const duration = Date.now() - start;
      this.recordSlowQuery(queryName, duration);
      throw error;
    }
  }

  private recordSlowQuery(queryName: string, duration: number): void {
    const existing = this.slowQueries.get(queryName) || { count: 0, totalTime: 0 };
    this.slowQueries.set(queryName, {
      count: existing.count + 1,
      totalTime: existing.totalTime + duration
    });
    
    // Log slow queries in development
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`Slow query detected: ${queryName} took ${duration}ms`);
    }
  }

  getSlowQueries(): Array<{ name: string; avgTime: number; count: number }> {
    return Array.from(this.slowQueries.entries())
      .map(([name, stats]) => ({
        name,
        avgTime: stats.totalTime / stats.count,
        count: stats.count
      }))
      .sort((a, b) => b.avgTime - a.avgTime);
  }
}

export const queryMonitor = new QueryMonitor();

// Connection health check
export async function checkDatabaseHealth(db: any): Promise<boolean> {
  try {
    await db.execute('SELECT 1');
    return true;
  } catch (error) {
    console.error('Database health check failed:', error);
    return false;
  }
}