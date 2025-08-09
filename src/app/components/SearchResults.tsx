"use client";

import { SearchResult } from "@/types";
import { Hash, User, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import DistributionGraph from "./DistributionGraph";
import { t } from "@/lib/i18n";

interface SearchResultsProps {
  results: SearchResult[];
  isLoading?: boolean;
  error?: string;
  className?: string;
}

export default function SearchResults({
  results,
  isLoading,
  error,
  className,
}: SearchResultsProps) {
  const translations = t();
  if (isLoading) {
    return (
      <div className={cn("w-full", className)}>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <div className="h-6 bg-gray-200 dark:bg-gray-600 rounded w-3/4 mb-3"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/2"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-2/3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={cn("w-full", className)}>
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 text-center">
          <div className="text-red-600 dark:text-red-400 font-medium">
            {error}
          </div>
        </div>
      </div>
    );
  }

  if (!results.length) {
    return (
      <div className={cn("w-full", className)}>
        <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-8 text-center">
          <User className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-300 font-medium">
            {translations.results.noResults}
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            {translations.results.noResultsHint}
          </p>
        </div>
      </div>
    );
  }

  const highlightMatches = (
    text: string,
    matches: { field: string; indices: number[][] }[]
  ) => {
    const fieldMatch = matches.find((m) => m.field === "arabic_name");
    if (!fieldMatch || !fieldMatch.indices.length) {
      return text;
    }

    // Merge overlapping indices and sort them
    const mergedIndices: number[][] = [];
    const sortedIndices = fieldMatch.indices.sort((a, b) => a[0] - b[0]);

    for (const [start, end] of sortedIndices) {
      if (mergedIndices.length === 0) {
        mergedIndices.push([start, end]);
      } else {
        const lastRange = mergedIndices[mergedIndices.length - 1];
        // Check if current range overlaps with the last one
        if (start <= lastRange[1] + 1) {
          // Merge overlapping ranges
          lastRange[1] = Math.max(lastRange[1], end);
        } else {
          mergedIndices.push([start, end]);
        }
      }
    }

    let result = "";
    let lastIndex = 0;

    mergedIndices.forEach(([start, end]) => {
      result += text.slice(lastIndex, start);
      result += `<mark class="bg-blue-100 dark:bg-blue-800 text-blue-900 dark:text-blue-200 px-1 rounded font-medium">${text.slice(
        start,
        end + 1
      )}</mark>`;
      lastIndex = end + 1;
    });

    result += text.slice(lastIndex);
    return result;
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
        {translations.search.resultsFound(results.length)}
      </div>

      <div className="space-y-4">
        {results.map((result, index) => (
          <div
            key={result.record.id || index}
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-colors p-6"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3
                    className="text-lg font-semibold text-gray-900 dark:text-gray-100 text-right flex-1"
                    dangerouslySetInnerHTML={{
                      __html: highlightMatches(
                        result.record.arabic_name,
                        result.matches
                      ),
                    }}
                  />

                  {/* Match Score - Mobile (inline with name) */}
                  <div className="md:hidden ml-4 flex flex-col items-start">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      {translations.search.searchAccuracy}
                    </div>
                    <div className="flex items-center">
                      <span className="ml-2 text-xs text-gray-600 dark:text-gray-300">
                        {Math.round((1 - result.score) * 100)}%
                      </span>
                      <div className="w-12 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div
                          className="bg-blue-500 dark:bg-blue-400 h-2 rounded-full transition-all"
                          style={{
                            width: `${Math.max(10, (1 - result.score) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center text-gray-600 dark:text-gray-300 justify-end">
                    <span className="ml-2">{result.record.seating_no}</span>
                    <Hash className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                  </div>

                  <div className="flex items-center text-gray-600 dark:text-gray-300 justify-end">
                    <span className="ml-2 font-semibold text-lg text-blue-600 dark:text-blue-400">
                      {result.record.total_degree}
                    </span>
                    <Trophy className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                  </div>

                  <div className="flex items-center text-gray-600 dark:text-gray-300 justify-end">
                    <div className="ml-2 text-right">
                      <span className="font-semibold text-green-600 dark:text-green-400">
                        {result.record.percentage}%
                      </span>
                      {result.record.percentage > 100 && (
                        <div className="text-xs text-orange-600 dark:text-orange-400 mt-1">
                          {translations.results.oldSystem}
                        </div>
                      )}
                    </div>
                    <div className="w-4 h-4 text-gray-400 dark:text-gray-500">
                      📊
                    </div>
                  </div>

                  <div className="flex items-center text-gray-600 dark:text-gray-300 justify-end">
                    <span className="ml-2 font-semibold text-purple-600 dark:text-purple-400">
                      #{result.record.ranking}
                    </span>
                    <div className="w-4 h-4 text-gray-400 dark:text-gray-500">
                      🏆
                    </div>
                  </div>
                </div>

                {/* Distribution Graph */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                  <DistributionGraph
                    studentScore={result.record.total_degree}
                    className=""
                  />
                </div>
              </div>

              {/* Match Score - Desktop (separate column) */}
              <div className="hidden md:flex ml-4 flex-col items-start">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  {translations.search.searchAccuracy}
                </div>
                <div className="flex items-center">
                  <span className="ml-2 text-xs text-gray-600 dark:text-gray-300">
                    {Math.round((1 - result.score) * 100)}%
                  </span>
                  <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div
                      className="bg-blue-500 dark:bg-blue-400 h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.max(10, (1 - result.score) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
