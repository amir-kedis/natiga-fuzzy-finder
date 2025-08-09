import { NextRequest, NextResponse } from "next/server";
import { cacheManager, CACHE_KEYS } from "@/lib/cache";
import { DatabaseRecord } from "@/types";
import { createApiResponse } from "@/lib/utils";
import { XLSXProcessor } from "@/lib/database/xlsx-processor";
import { initializeSearch } from "@/lib/search/fuzzy-search";
import { t } from "@/lib/i18n";
import path from "path";
import fs from "fs";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "50");
    const filter = searchParams.get("filter");

    // Try to get data from cache first
    let records = cacheManager.get<DatabaseRecord[]>(CACHE_KEYS.ALL_RECORDS);

    if (!records) {
      // Load data from the fixed natiga.xlsx file
      try {
        const filePath = path.join(process.cwd(), "public", "natiga.xlsx");

        if (!fs.existsSync(filePath)) {
          return NextResponse.json(
            createApiResponse(false, null, t().api.fileNotFound),
            { status: 404 }
          );
        }

        const fileBuffer = fs.readFileSync(filePath);
        const result = await XLSXProcessor.processFile(fileBuffer);

        if (result.errors.length > 0) {
          console.warn("XLSX processing warnings:", result.errors);
        }

        records = result.records;

        // Cache the data
        cacheManager.set(CACHE_KEYS.ALL_RECORDS, records);

        // Initialize search with the loaded data
        if (records.length > 0) {
          initializeSearch(records);
        }

        console.log(`Loaded ${records.length} records from natiga.xlsx`);
      } catch (error) {
        console.error("Error loading natiga.xlsx:", error);
        return NextResponse.json(
          createApiResponse(false, null, t().api.fileLoadError),
          { status: 500 }
        );
      }
    }

    // Apply filtering if specified
    let filteredRecords = records || [];
    if (filter && records) {
      const filterLower = filter.toLowerCase();
      filteredRecords = records.filter(
        (record) =>
          record.arabic_name.toLowerCase().includes(filterLower) ||
          record.seating_no.toString().includes(filter)
      );
    }

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedRecords = filteredRecords.slice(startIndex, endIndex);

    return NextResponse.json({
      success: true,
      data: paginatedRecords,
      pagination: {
        page,
        limit,
        total: filteredRecords.length,
        totalPages: Math.ceil(filteredRecords.length / limit),
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in /api/data:", error);
    return NextResponse.json(
      createApiResponse(false, null, t().api.dataFetchFailed),
      { status: 500 }
    );
  }
}
