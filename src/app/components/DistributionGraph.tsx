"use client";

import { useDistribution } from "@/lib/hooks/useDistribution";
import { t } from "@/lib/i18n";

interface DistributionGraphProps {
  studentScore: number;
  className?: string;
}

export default function DistributionGraph({
  studentScore,
  className = "",
}: DistributionGraphProps) {
  const { distributionData, loading, error, findStudentBinIndex, getMaxCount } =
    useDistribution();
  const translations = t();

  if (loading) {
    return (
      <div className={`flex items-center justify-center h-32 ${className}`}>
        <div className="animate-pulse bg-gray-200 dark:bg-gray-600 rounded h-8 w-full"></div>
      </div>
    );
  }

  if (error || !distributionData) {
    return (
      <div className={`flex items-center justify-center h-32 ${className}`}>
        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
          {error || translations.distribution.loadingError}
        </div>
      </div>
    );
  }

  const finalStudentBinIndex = findStudentBinIndex(studentScore);
  const maxCount = getMaxCount();

  return (
    <div className={`w-full ${className}`}>
      <div className="mb-2 text-xs text-gray-500 dark:text-gray-400 text-right">
        {translations.distribution.title}
      </div>

      <div className="flex items-end justify-between h-32 gap-0.5">
        {distributionData.distribution.map((bin, index) => {
          const isStudentBin = index === finalStudentBinIndex;
          const height = maxCount > 0 ? (bin.count / maxCount) * 100 : 0;

          return (
            <div
              key={index}
              className="flex-1 relative group h-full flex items-end"
              title={`${Math.round(bin.min)}-${Math.round(bin.max)}: ${
                bin.count
              } ${
                translations.distribution.studentCount
              } (${bin.percentage.toFixed(1)}%)`}
            >
              <div
                className={`w-full rounded-sm transition-all duration-200 ${
                  isStudentBin
                    ? "bg-red-500 dark:bg-red-400 ring-2 ring-red-300 dark:ring-red-600"
                    : "bg-blue-200 dark:bg-blue-600 hover:bg-blue-300 dark:hover:bg-blue-500"
                }`}
                style={{ height: `${Math.max(height, 2)}%` }}
              />

              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                <div className="text-center">
                  <div>
                    {Math.round(bin.min)}-{Math.round(bin.max)}
                  </div>
                  <div>
                    {bin.count} {translations.distribution.studentCount}
                  </div>
                  <div>{bin.percentage.toFixed(1)}%</div>
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900 dark:border-t-gray-100"></div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between items-center mt-2 text-xs text-gray-500 dark:text-gray-400">
        <span>{Math.round(distributionData.stats.min)}</span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-blue-200 dark:bg-blue-600 rounded-sm"></div>
            <span>{translations.distribution.students}</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-red-500 dark:bg-red-400 rounded-sm"></div>
            <span>{translations.distribution.yourPosition}</span>
          </div>
        </div>
        <span>{Math.round(distributionData.stats.max)}</span>
      </div>
    </div>
  );
}
