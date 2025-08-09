import NodeCache from "node-cache";
import { CacheStats } from "@/types";

/**
 * In-memory cache for storing processed XLSX data and search results
 * Configured for optimal performance with TTL and periodic checks
 */
class CacheManager {
  private cache: NodeCache;
  private stats: { hits: number; misses: number };

  constructor() {
    this.cache = new NodeCache({
      stdTTL: 3600, // 1 hour default TTL
      checkperiod: 300, // Check for expired keys every 5 minutes
      useClones: false, // Don't clone objects for better performance
      deleteOnExpire: true,
    });

    this.stats = { hits: 0, misses: 0 };

    // Log cache events in development
    if (process.env.NODE_ENV === "development") {
      this.cache.on("set", (key) => {
        console.log(`Cache SET: ${key}`);
      });

      this.cache.on("expired", (key) => {
        console.log(`Cache EXPIRED: ${key}`);
      });
    }
  }

  /**
   * Get a value from cache
   */
  get<T>(key: string): T | undefined {
    const value = this.cache.get<T>(key);
    if (value !== undefined) {
      this.stats.hits++;
    } else {
      this.stats.misses++;
    }
    return value;
  }

  /**
   * Set a value in cache with optional TTL
   */
  set<T>(key: string, value: T, ttl?: number): boolean {
    return this.cache.set(key, value, ttl || 3600);
  }

  /**
   * Delete a specific key from cache
   */
  del(key: string | string[]): number {
    return this.cache.del(key);
  }

  /**
   * Clear all cache entries
   */
  flush(): void {
    this.cache.flushAll();
    this.stats = { hits: 0, misses: 0 };
  }

  /**
   * Get cache statistics
   */
  getStats(): CacheStats {
    const keys = this.cache.keys();
    return {
      hits: this.stats.hits,
      misses: this.stats.misses,
      keys: keys.length,
      size: this.formatBytes(this.cache.getStats().ksize * 1024), // Approximate
      uptime: process.uptime(),
    };
  }

  /**
   * Check if a key exists in cache
   */
  has(key: string): boolean {
    return this.cache.has(key);
  }

  /**
   * Get all keys in cache
   */
  keys(): string[] {
    return this.cache.keys();
  }

  private formatBytes(bytes: number): string {
    const sizes = ["B", "KB", "MB", "GB"];
    if (bytes === 0) return "0 B";
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
  }
}

// Singleton instance
export const cacheManager = new CacheManager();

// Cache keys constants
export const CACHE_KEYS = {
  ALL_RECORDS: "all_records",
  SEARCH_PREFIX: "search:",
  XLSX_DATA: "xlsx_data",
  STATS: "stats",
} as const;
