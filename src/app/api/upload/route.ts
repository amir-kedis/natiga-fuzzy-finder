import { NextRequest, NextResponse } from "next/server";
import { XLSXProcessor } from "@/lib/database/xlsx-processor";
import { cacheManager, CACHE_KEYS } from "@/lib/cache";
import { initializeSearch } from "@/lib/search/fuzzy-search";
import { createApiResponse, isXLSXFile, sanitizeFilename } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        createApiResponse(false, undefined, "No file provided"),
        { status: 400 }
      );
    }

    // Validate file type
    if (!isXLSXFile(file.name)) {
      return NextResponse.json(
        createApiResponse(
          false,
          undefined,
          "File must be an Excel file (.xlsx or .xls)"
        ),
        { status: 400 }
      );
    }

    // Validate file size (max 30MB)
    const maxSize = 30 * 1024 * 1024; // 30MB
    if (file.size > maxSize) {
      return NextResponse.json(
        createApiResponse(false, undefined, "File size must be less than 30MB"),
        { status: 400 }
      );
    }

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Validate XLSX format
    const validation = XLSXProcessor.validateFile(buffer);
    if (!validation.valid) {
      return NextResponse.json(
        createApiResponse(
          false,
          undefined,
          validation.error || "Invalid file format"
        ),
        { status: 400 }
      );
    }

    // Process the file
    const { records, errors } = await XLSXProcessor.processFile(buffer);

    if (records.length === 0 && errors.length > 0) {
      return NextResponse.json(
        createApiResponse(
          false,
          undefined,
          "No valid records found",
          errors.join("; ")
        ),
        { status: 400 }
      );
    }

    // Store records in cache
    cacheManager.set(CACHE_KEYS.ALL_RECORDS, records);

    // Clear search cache since we have new data
    const cacheKeys = cacheManager.keys();
    const searchKeys = cacheKeys.filter((key) =>
      key.startsWith(CACHE_KEYS.SEARCH_PREFIX)
    );
    if (searchKeys.length > 0) {
      cacheManager.del(searchKeys);
    }

    // Initialize search index with new data
    initializeSearch(records);

    const response = {
      success: true,
      recordsProcessed: records.length,
      errors,
      fileName: sanitizeFilename(file.name),
    };

    return NextResponse.json(
      createApiResponse(
        true,
        response,
        undefined,
        `Successfully processed ${records.length} records`
      )
    );
  } catch (error) {
    console.error("Error in /api/upload:", error);
    return NextResponse.json(
      createApiResponse(false, undefined, "Upload processing failed"),
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    createApiResponse(false, undefined, "Use POST method to upload files"),
    { status: 405 }
  );
}
