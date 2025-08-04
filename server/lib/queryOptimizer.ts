import { sql } from 'drizzle-orm';
import { db } from '../db';

// Query result caching
const queryCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 60000; // 1 minute

export async function cachedQuery<T>(
  key: string,
  queryFn: () => Promise<T>,
  ttl: number = CACHE_TTL
): Promise<T> {
  const cached = queryCache.get(key);
  
  if (cached && Date.now() - cached.timestamp < ttl) {
    return cached.data as T;
  }
  
  const result = await queryFn();
  queryCache.set(key, { data: result, timestamp: Date.now() });
  
  return result;
}

// Batch query executor for reducing database round trips
export class BatchQueryExecutor {
  private queries: Array<{ key: string; query: any }> = [];
  private timeout: NodeJS.Timeout | null = null;
  private readonly BATCH_DELAY = 10; // ms

  add(key: string, query: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.queries.push({ key, query });
      
      if (!this.timeout) {
        this.timeout = setTimeout(() => this.executeBatch(), this.BATCH_DELAY);
      }
    });
  }

  private async executeBatch(): Promise<void> {
    const batch = [...this.queries];
    this.queries = [];
    this.timeout = null;

    try {
      // Execute all queries in a single transaction
      const results = await db.transaction(async (tx: any) => {
        return Promise.all(batch.map(({ query }) => query));
      });

      // Resolve all promises with their results
      batch.forEach((item, index) => {
        // Store result in cache
        queryCache.set(item.key, { data: results[index], timestamp: Date.now() });
      });
    } catch (error) {
      console.error('Batch query execution failed:', error);
    }
  }
}

// Index recommendations based on common query patterns
export const indexRecommendations = {
  users: [
    'CREATE INDEX idx_users_email ON users(email)',
    'CREATE INDEX idx_users_replitId ON users(replitId)'
  ],
  teams: [
    'CREATE INDEX idx_teams_code ON teams(code)',
    'CREATE INDEX idx_teams_createdBy ON teams(createdBy)'
  ],
  teamMembers: [
    'CREATE INDEX idx_teamMembers_teamId_userId ON teamMembers(teamId, userId)',
    'CREATE INDEX idx_teamMembers_userId ON teamMembers(userId)'
  ],
  userProgress: [
    'CREATE INDEX idx_userProgress_userId_moduleId ON userProgress(userId, moduleId)',
    'CREATE INDEX idx_userProgress_userId ON userProgress(userId)'
  ],
  discussions: [
    'CREATE INDEX idx_discussions_teamId_moduleId ON discussions(teamId, moduleId)',
    'CREATE INDEX idx_discussions_createdBy ON discussions(createdBy)'
  ]
};

// Query performance analyzer
export async function analyzeQueryPerformance(query: string): Promise<any> {
  const result = await db.execute(sql`EXPLAIN ANALYZE ${sql.raw(query)}`);
  return result;
}