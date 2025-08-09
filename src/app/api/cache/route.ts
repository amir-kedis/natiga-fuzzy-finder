import { NextResponse } from "next/server";
import { cacheManager } from "@/lib/cache";
import { createApiResponse } from "@/lib/utils";

export async function GET() {
  try {
    const stats = cacheManager.getStats();

    return NextResponse.json(
      createApiResponse(true, {
        cache: stats,
        server: {
          uptime: process.uptime(),
          memory: process.memoryUsage(),
          nodeVersion: process.version,
          platform: process.platform,
        },
        environment: process.env.NODE_ENV,
      })
    );
  } catch (error) {
    console.error("Error in /api/cache/status:", error);
    return NextResponse.json(
      createApiResponse(false, null, "Failed to get cache status"),
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    cacheManager.flush();

    return NextResponse.json(
      createApiResponse(true, null, undefined, "Cache cleared successfully")
    );
  } catch (error) {
    console.error("Error clearing cache:", error);
    return NextResponse.json(
      createApiResponse(false, null, "Failed to clear cache"),
      { status: 500 }
    );
  }
}
