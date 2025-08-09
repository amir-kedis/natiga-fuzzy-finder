import { NextRequest, NextResponse } from "next/server";
import { cacheManager, CACHE_KEYS } from "@/lib/cache";
import { DatabaseRecord } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const bins = parseInt(searchParams.get("bins") || "20");

    // Get cached data
    const cachedData = cacheManager.get<DatabaseRecord[]>(
      CACHE_KEYS.ALL_RECORDS
    );

    if (!cachedData || !Array.isArray(cachedData)) {
      return NextResponse.json({
        success: false,
        error: "No data available. Please upload an XLSX file first.",
      });
    }

    const records = cachedData;

    // Calculate distribution
    const scores = records
      .map((record) => record.total_degree)
      .filter((score) => typeof score === "number");

    if (scores.length === 0) {
      return NextResponse.json({
        success: false,
        error: "No valid scores found",
      });
    }

    // Find min and max efficiently without spread operator to avoid stack overflow
    let minScore = scores[0];
    let maxScore = scores[0];
    for (let i = 1; i < scores.length; i++) {
      if (scores[i] < minScore) minScore = scores[i];
      if (scores[i] > maxScore) maxScore = scores[i];
    }

    const range = maxScore - minScore;
    const binSize = range / bins;

    // Handle edge case where all scores are the same
    if (range === 0) {
      const distribution = Array(bins)
        .fill(0)
        .map((_, index) => ({
          min: minScore,
          max: minScore,
          count: index === 0 ? scores.length : 0,
          percentage: index === 0 ? 100 : 0,
        }));

      return NextResponse.json({
        success: true,
        data: {
          distribution,
          stats: {
            total: scores.length,
            min: minScore,
            max: maxScore,
            average: minScore,
            median: minScore,
          },
        },
      });
    }

    // Create bins
    const distribution = Array(bins)
      .fill(0)
      .map((_, index) => ({
        min: minScore + index * binSize,
        max: minScore + (index + 1) * binSize,
        count: 0,
        percentage: 0,
      }));

    // Count scores in each bin
    scores.forEach((score) => {
      const binIndex = Math.min(
        Math.floor((score - minScore) / binSize),
        bins - 1
      );
      distribution[binIndex].count++;
    });

    // Calculate percentages
    const totalCount = scores.length;
    distribution.forEach((bin) => {
      bin.percentage = (bin.count / totalCount) * 100;
    });

    // Calculate average efficiently
    const average =
      scores.reduce((sum, score) => sum + score, 0) / scores.length;

    // Calculate median efficiently (sample-based for large datasets)
    let median;
    if (scores.length > 10000) {
      // For very large datasets, use approximate median from a sample
      const sampleSize = 1000;
      const step = Math.floor(scores.length / sampleSize);
      const sample = [];
      for (let i = 0; i < scores.length; i += step) {
        sample.push(scores[i]);
      }
      sample.sort((a, b) => a - b);
      median = sample[Math.floor(sample.length / 2)];
    } else {
      // For smaller datasets, calculate exact median
      const sortedScores = [...scores].sort((a, b) => a - b);
      median = sortedScores[Math.floor(sortedScores.length / 2)];
    }

    return NextResponse.json({
      success: true,
      data: {
        distribution,
        stats: {
          total: totalCount,
          min: minScore,
          max: maxScore,
          average: average,
          median: median,
        },
      },
    });
  } catch (error) {
    console.error("Distribution API error:", error);
    return NextResponse.json({
      success: false,
      error: "Failed to calculate distribution",
    });
  }
}
