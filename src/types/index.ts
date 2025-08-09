/**
 * Core data types for the Natiga application
 */

export interface DatabaseRecord {
  id: string;
  seating_no: string;
  arabic_name: string;
  total_degree: number;
  percentage: number; // Grade percentage out of 320
  ranking: number; // Ranking based on total_degree
  createdAt: Date;
  updatedAt: Date;
}

export interface SearchResult {
  record: DatabaseRecord;
  score: number;
  matches: {
    field: string;
    indices: number[][];
  }[];
}

export interface CacheStats {
  hits: number;
  misses: number;
  keys: number;
  size: string;
  uptime: number;
}

export interface UploadResult {
  success: boolean;
  recordsProcessed: number;
  errors: string[];
  fileName: string;
}

export interface SearchOptions {
  threshold?: number;
  limit?: number;
  includeScore?: boolean;
  includeMatches?: boolean;
  keys?: string[];
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
