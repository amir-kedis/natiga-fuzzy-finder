"use client";

import { useState, useEffect } from "react";
import { Database, Search as SearchIcon, Trophy } from "lucide-react";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";
import { SearchResult } from "@/types";
import { t } from "@/lib/i18n";

export default function Home() {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Load data on component mount
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch("/api/data");
        const result = await response.json();

        if (result.success) {
          setDataLoaded(true);
          setError(null);
        } else {
          setError(result.error || t().api.fileLoadError);
        }
      } catch {
        setError(t().api.fileLoadError);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleSearchResults = (results: SearchResult[]) => {
    setSearchResults(results);
    setError(null);
  };

  const handleSearchError = (errorMsg: string) => {
    setError(errorMsg);
    setSearchResults([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-lg">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {t().page.header.title}
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t().page.header.subtitle}
                </p>
              </div>
            </div>

            {dataLoaded && (
              <div className="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400">
                <Trophy className="w-4 h-4" />
                <span>{t().page.header.dataLoaded}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="text-center py-12">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <SearchIcon className="w-16 h-16 text-blue-500 dark:text-blue-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                {t().page.welcome.title}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                {t().page.welcome.description}
              </p>
            </div>

            {/* Data Loading Status */}
            {isLoading && (
              <div className="text-center mb-8">
                <div className="text-gray-600 dark:text-gray-400">
                  {t().page.welcome.loadingData}
                </div>
              </div>
            )}

            {!isLoading && !dataLoaded && (
              <div className="text-center mb-8">
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 text-yellow-800 dark:text-yellow-200">
                  {t().page.welcome.dataNotLoaded}
                </div>
              </div>
            )}

            {/* Search Section */}
            {dataLoaded && (
              <div className="mb-8">
                <SearchBar
                  onResults={handleSearchResults}
                  onError={handleSearchError}
                  placeholder={t().search.placeholder}
                  className="mx-auto"
                />
              </div>
            )}

            {/* Error Display */}
            {error && (
              <div className="mb-8">
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-red-800 dark:text-red-200 text-center">
                  {error}
                </div>
              </div>
            )}

            {/* Search Results */}
            {dataLoaded && (
              <SearchResults
                results={searchResults}
                isLoading={false}
                error={error || undefined}
              />
            )}

            {/* Instructions */}
            {!searchResults.length && !error && dataLoaded && (
              <div className="mt-12">
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-200 mb-2">
                    {t().page.welcome.searchInstructions.title}
                  </h3>
                  <p className="text-blue-800 dark:text-blue-300 text-sm">
                    {t().page.welcome.searchInstructions.description}
                  </p>
                </div>
              </div>
            )}

            {/* Features */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <SearchIcon className="w-12 h-12 text-blue-500 dark:text-blue-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {t().page.features.smartSearch.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t().page.features.smartSearch.description}
                </p>
              </div>

              <div className="text-center p-6">
                <Trophy className="w-12 h-12 text-green-500 dark:text-green-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {t().page.features.fast.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t().page.features.fast.description}
                </p>
              </div>

              <div className="text-center p-6">
                <Database className="w-12 h-12 text-purple-500 dark:text-purple-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {t().page.features.comprehensive.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t().page.features.comprehensive.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p>{t().page.footer.copyright}</p>
            <p className="text-sm mt-2">{t().page.footer.subtitle}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
