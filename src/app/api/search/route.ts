import { NextRequest, NextResponse } from "next/server";
import { cacheManager, CACHE_KEYS } from "@/lib/cache";
import { getSearchInstance, initializeSearch } from "@/lib/search/fuzzy-search";
import { DatabaseRecord } from "@/types";
import { createApiResponse, generateCacheKey } from "@/lib/utils";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim();
    const limit = parseInt(searchParams.get("limit") || "20");
    const threshold = parseFloat(searchParams.get("threshold") || "0.3");

    if (!query) {
      return NextResponse.json(
        createApiResponse(false, null, 'Query parameter "q" is required'),
        { status: 400 }
      );
    }

    // Generate cache key for this search
    const cacheKey = generateCacheKey(
      CACHE_KEYS.SEARCH_PREFIX,
      query,
      limit,
      threshold
    );

    // Check cache first
    const cachedResults = cacheManager.get(cacheKey);
    if (cachedResults) {
      return NextResponse.json(
        createApiResponse(true, cachedResults, undefined, "Results from cache")
      );
    }

    // Get records from cache
    const records =
      cacheManager.get<DatabaseRecord[]>(CACHE_KEYS.ALL_RECORDS) || [];

    if (records.length === 0) {
      return NextResponse.json(
        createApiResponse(
          true,
          [],
          undefined,
          "No data available. Please upload an XLSX file first."
        )
      );
    }

    // Initialize or get search instance
    let searchInstance = getSearchInstance();
    if (!searchInstance) {
      searchInstance = initializeSearch(records);
    }

    // Perform the search
    const searchResults = searchInstance.search(query, {
      limit,
      threshold,
      includeScore: true,
      includeMatches: true,
    });

    // Cache the results for 5 minutes
    cacheManager.set(cacheKey, searchResults, 300);

    return NextResponse.json(
      createApiResponse(
        true,
        searchResults,
        undefined,
        `Found ${searchResults.length} results`
      )
    );
  } catch (error) {
    console.error("Error in /api/search:", error);
    return NextResponse.json(
      createApiResponse(false, undefined, "Search failed"),
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    let { query } = body;
    const { options = {} } = body;

    if (!query?.trim()) {
      return NextResponse.json(
        createApiResponse(false, null, "Query is required"),
        { status: 400 }
      );
    }

    // Handle both normal and URL-encoded Arabic text
    try {
      // Try to decode if it appears to be URL-encoded
      const decodedQuery = decodeURIComponent(query);
      // If decoding produces a different result, use the decoded version
      if (decodedQuery !== query) {
        query = decodedQuery;
      }
    } catch {
      // If decoding fails, use the original query
      console.log("Query decoding failed, using original:", query);
    }

    // Normalize the query
    query = query.trim();

    const records =
      cacheManager.get<DatabaseRecord[]>(CACHE_KEYS.ALL_RECORDS) || [];

    if (records.length === 0) {
      return NextResponse.json(
        createApiResponse(true, [], undefined, "No data available")
      );
    }

    let searchInstance = getSearchInstance();
    if (!searchInstance) {
      searchInstance = initializeSearch(records);
    }

    const searchResults = searchInstance.search(query, {
      limit: options.limit || 20,
      threshold: options.threshold || 0.3,
      includeScore: true,
      includeMatches: true,
      ...options,
    });

    return NextResponse.json(createApiResponse(true, searchResults));
  } catch (error) {
    console.error("Error in POST /api/search:", error);
    return NextResponse.json(
      createApiResponse(false, undefined, "Search failed"),
      { status: 500 }
    );
  }
}
