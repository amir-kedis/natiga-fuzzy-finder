"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Search, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { SearchResult } from "@/types";
import { t } from "@/lib/i18n";

interface SearchBarProps {
  onResults?: (results: SearchResult[]) => void;
  onError?: (error: string) => void;
  placeholder?: string;
  className?: string;
}

export default function SearchBar({
  onResults,
  onError,
  placeholder,
  className,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const abortControllerRef = useRef<AbortController | undefined>(undefined);

  const translations = t();
  const defaultPlaceholder = placeholder || translations.search.placeholder;

  const performSearch = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        onResults?.([]);
        return;
      }

      // Cancel any ongoing request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      // Create new AbortController for this request
      const abortController = new AbortController();
      abortControllerRef.current = abortController;

      setIsSearching(true);
      try {
        // Create URL with proper encoding for Arabic text
        const url = new URL("/api/search", window.location.origin);
        url.searchParams.set("q", searchQuery);
        url.searchParams.set("limit", "50");

        const response = await fetch(url.toString(), {
          signal: abortController.signal,
        });

        // Check if this request was aborted
        if (abortController.signal.aborted) {
          return;
        }

        const result = await response.json();

        if (result.success) {
          onResults?.(result.data || []);
        } else {
          onError?.(result.error || translations.search.searchFailed);
          onResults?.([]);
        }
      } catch {
        // Don't show error if request was aborted
        if (abortController.signal.aborted) {
          return;
        }
        onError?.(translations.search.searchExecutionFailed);
        onResults?.([]);
      } finally {
        // Only clear loading state if this is still the current request
        if (abortControllerRef.current === abortController) {
          setIsSearching(false);
        }
      }
    },
    [
      onResults,
      onError,
      translations.search.searchFailed,
      translations.search.searchExecutionFailed,
    ]
  );

  // Debounced search function
  const debouncedSearch = useCallback(
    (searchQuery: string) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => performSearch(searchQuery), 300);
    },
    [performSearch]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleInputChange = (value: string) => {
    setQuery(value);
    debouncedSearch(value);
  };

  const handleClear = () => {
    setQuery("");
    onResults?.([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      performSearch(query);
    }
  };

  return (
    <div className={cn("relative w-full max-w-2xl", className)}>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          {isSearching ? (
            <Loader2 className="h-5 w-5 text-gray-400 dark:text-gray-500 animate-spin" />
          ) : (
            <Search className="h-5 w-5 text-gray-400 dark:text-gray-500" />
          )}
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={defaultPlaceholder}
          dir="rtl"
          className={cn(
            "w-full pr-10 pl-10 py-3 border border-gray-300 dark:border-gray-600 rounded-lg",
            "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100",
            "focus:ring-2 focus:ring-blue-500 focus:border-transparent",
            "placeholder-gray-500 dark:placeholder-gray-400",
            "transition-shadow duration-200"
          )}
        />

        {query && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 left-0 pl-3 flex items-center hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="h-5 w-5 text-gray-400 dark:text-gray-500" />
          </button>
        )}
      </div>
    </div>
  );
}
