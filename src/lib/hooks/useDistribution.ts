"use client";

import { useEffect, useState } from "react";

interface DistributionBin {
  min: number;
  max: number;
  count: number;
  percentage: number;
}

interface DistributionData {
  distribution: DistributionBin[];
  stats: {
    total: number;
    min: number;
    max: number;
    average: number;
    median: number;
  };
}

// Global cache for distribution data
let cachedDistribution: DistributionData | null = null;
let distributionPromise: Promise<DistributionData | null> | null = null;

const fetchDistribution = async (): Promise<DistributionData | null> => {
  try {
    const response = await fetch("/api/distribution?bins=15");
    const result = await response.json();
    if (result.success) {
      cachedDistribution = result.data;
      return result.data;
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch distribution:", error);
    return null;
  }
};

export const useDistribution = () => {
  const [distributionData, setDistributionData] =
    useState<DistributionData | null>(cachedDistribution);
  const [loading, setLoading] = useState(!cachedDistribution);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cachedDistribution) {
      setDistributionData(cachedDistribution);
      setLoading(false);
      return;
    }

    if (!distributionPromise) {
      distributionPromise = fetchDistribution();
    }

    distributionPromise
      .then((data) => {
        setDistributionData(data);
        setError(data ? null : "Failed to load distribution data");
      })
      .catch((err) => {
        setError(err.message || "Failed to load distribution data");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const findStudentBinIndex = (studentScore: number): number => {
    if (!distributionData) return -1;

    // Find which bin the student's score falls into
    const binIndex = distributionData.distribution.findIndex(
      (bin) => studentScore >= bin.min && studentScore < bin.max
    );

    // If not found in any bin, check if it's the maximum score (edge case)
    const isMaxScore = studentScore === distributionData.stats.max;
    return binIndex !== -1
      ? binIndex
      : isMaxScore
      ? distributionData.distribution.length - 1
      : -1;
  };

  const getMaxCount = (): number => {
    if (!distributionData) return 0;

    let maxCount = 0;
    for (const bin of distributionData.distribution) {
      if (bin.count > maxCount) {
        maxCount = bin.count;
      }
    }
    return maxCount;
  };

  return {
    distributionData,
    loading,
    error,
    findStudentBinIndex,
    getMaxCount,
  };
};

// Reset cache function (useful when data changes)
export const resetDistributionCache = () => {
  cachedDistribution = null;
  distributionPromise = null;
};
