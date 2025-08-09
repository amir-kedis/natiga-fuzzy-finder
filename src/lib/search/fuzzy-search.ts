import Fuse from "fuse.js";
import { DatabaseRecord, SearchResult, SearchOptions } from "@/types";

/**
 * Fuzzy search implementation optimized for arabic name searching
 * Uses Fuse.js for intelligent matching with typo tolerance
 */
export class FuzzySearch {
  private fuse: Fuse<DatabaseRecord>;
  private records: DatabaseRecord[];

  constructor(records: DatabaseRecord[]) {
    this.records = records;
    this.fuse = new Fuse(records, {
      // Include score and match information
      includeScore: true,
      includeMatches: true,

      // Search configuration optimized for arabic names
      threshold: 0.3, // Lower = more strict matching
      distance: 100, // Maximum distance for match
      minMatchCharLength: 2, // Minimum characters to match

      // Define searchable fields with weights
      keys: [
        { name: "arabic_name", weight: 0.8 }, // Primary search field
        { name: "seating_no", weight: 0.2 },
      ],

      // Enable advanced pattern matching
      useExtendedSearch: true,
      ignoreLocation: true,
      ignoreFieldNorm: false,
    });
  }

  /**
   * Search for records using fuzzy matching
   */
  search(query: string, options: SearchOptions = {}): SearchResult[] {
    if (!query.trim()) {
      return [];
    }

    const searchOptions = {
      limit: options.limit || 50,
      ...options,
    };

    // Perform the search
    const fuseResults = this.fuse.search(query, searchOptions);

    // Transform results to our SearchResult format
    return fuseResults.map(
      (result): SearchResult => ({
        record: result.item,
        score: result.score || 0,
        matches: (result.matches || []).map((match) => ({
          field: match.key || "",
          indices: (match.indices || []).map(([start, end]) => [start, end]),
        })),
      })
    );
  }

  /**
   * Search with advanced patterns
   * Supports Fuse.js extended search syntax:
   * - "exact phrase" for exact matches
   * - !fire for items that do not contain fire
   * - ^john for items that start with john
   * - john$ for items that end with john
   */
  advancedSearch(pattern: string, options: SearchOptions = {}): SearchResult[] {
    return this.search(pattern, options);
  }

  /**
   * Get suggestions based on partial input
   * Useful for autocomplete functionality
   */
  getSuggestions(partial: string, limit: number = 10): string[] {
    if (!partial.trim() || partial.length < 2) {
      return [];
    }

    const results = this.search(partial, { limit: limit * 2 });
    const suggestions = new Set<string>();

    results.forEach((result) => {
      const name = result.record.arabic_name;
      // Add full names that start with the partial
      if (name.toLowerCase().startsWith(partial.toLowerCase())) {
        suggestions.add(name);
      }

      // Add individual words that start with the partial
      name.split(" ").forEach((word) => {
        if (
          word.toLowerCase().startsWith(partial.toLowerCase()) &&
          word.length > partial.length
        ) {
          suggestions.add(word);
        }
      });
    });

    return Array.from(suggestions).slice(0, limit);
  }

  /**
   * Search by specific field
   */
  searchByField(
    field: keyof DatabaseRecord,
    query: string,
    options: SearchOptions = {}
  ): SearchResult[] {
    const fieldFuse = new Fuse(this.records, {
      includeScore: true,
      includeMatches: true,
      threshold: options.threshold || 0.3,
      keys: [{ name: field as string, weight: 1.0 }],
      useExtendedSearch: true,
    });

    const results = fieldFuse.search(query, { limit: options.limit || 50 });

    return results.map(
      (result): SearchResult => ({
        record: result.item,
        score: result.score || 0,
        matches: (result.matches || []).map((match) => ({
          field: match.key || "",
          indices: (match.indices || []).map(([start, end]) => [start, end]),
        })),
      })
    );
  }

  /**
   * Update the search index with new records
   */
  updateIndex(newRecords: DatabaseRecord[]): void {
    this.records = newRecords;
    this.fuse.setCollection(newRecords);
  }

  /**
   * Get search statistics
   */
  getStats() {
    return {
      totalRecords: this.records.length,
      searchableFields: ["arabic_name", "seating_no"],
      lastUpdated: new Date().toISOString(),
    };
  }

  /**
   * Highlight matches in search results
   */
  highlightMatches(text: string, indices: number[][]): string {
    if (!indices.length) return text;

    let result = "";
    let lastIndex = 0;

    indices.forEach(([start, end]) => {
      result += text.slice(lastIndex, start);
      result += `<mark>${text.slice(start, end + 1)}</mark>`;
      lastIndex = end + 1;
    });

    result += text.slice(lastIndex);
    return result;
  }
}

/**
 * Global search instance - will be initialized with data
 */
let globalSearchInstance: FuzzySearch | null = null;

/**
 * Initialize or update the global search instance
 */
export function initializeSearch(records: DatabaseRecord[]): FuzzySearch {
  globalSearchInstance = new FuzzySearch(records);
  return globalSearchInstance;
}

/**
 * Get the global search instance
 */
export function getSearchInstance(): FuzzySearch | null {
  return globalSearchInstance;
}
