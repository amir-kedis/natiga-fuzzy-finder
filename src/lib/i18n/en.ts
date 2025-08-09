/**
 * English language strings for the Natiga application
 * Contains all user-facing text in English (for future multilingual support)
 */

export const en = {
  // Search functionality
  search: {
    placeholder: "Search by Arabic name...",
    searchFailed: "Search failed",
    searchExecutionFailed: "Failed to execute search",
    searchAccuracy: "Search Accuracy",
    resultsFound: (count: number) =>
      `Found ${count} result${count !== 1 ? "s" : ""}`,
  },

  // Results display
  results: {
    noResults: "No results found",
    noResultsHint:
      "Try searching with a different name or ensure data is available",
    oldSystem: "Old System",
  },

  // Distribution graph
  distribution: {
    title: "Grade Distribution",
    students: "Students",
    yourPosition: "Your Position",
    studentCount: "student",
    loadingError: "Failed to load distribution data",
  },

  // Data processing
  data: {
    unknownSeatingNumber: "Unknown",
    unknownName: "Unknown Name",
  },

  // Field mappings for XLSX processing
  fields: {
    seatingNumber: {
      english: ["Seating No", "Seeting No", "Seat No", "Student No", "ID"],
    },
    studentName: {
      english: ["Arabic Name", "Student Name", "Full Name", "Name"],
    },
    totalDegree: {
      english: ["Total Degree", "Total", "Degree", "Score", "Marks"],
    },
  },

  // API error messages
  api: {
    noDataAvailable: "No data available. Please upload an XLSX file first.",
    noValidScores: "No valid scores found",
    distributionCalculationFailed: "Failed to calculate distribution",
    fileLoadError: "Failed to load results file",
    fileNotFound: "natiga.xlsx file not found in public folder",
    dataFetchFailed: "Failed to fetch data",
    invalidScore: (score: number) =>
      `Invalid score ${score}. Scores must be between 0 and 320.`,
  },

  // Common UI elements
  ui: {
    loading: "Loading...",
    error: "Error",
    retry: "Retry",
  },

  // Page content
  page: {
    header: {
      title: "Results",
      subtitle: "Search Results",
      dataLoaded: "Data Loaded",
    },
    welcome: {
      title: "Search Results",
      description:
        "Search for results using the Arabic name to get the seating number and total score. The system supports smart search even with spelling errors.",
      loadingData: "Loading data...",
      dataNotLoaded:
        "Data not loaded yet. Make sure natiga.xlsx file exists in the public folder",
      searchInstructions: {
        title: "How to Search",
        description:
          "Type the full Arabic name or part of it to search for results. You can also search by seating number.",
      },
    },
    features: {
      smartSearch: {
        title: "Smart Search",
        description: "Find results even with spelling errors or partial search",
      },
      fast: {
        title: "Very Fast",
        description: "Smart caching ensures instant results",
      },
      comprehensive: {
        title: "Comprehensive Support",
        description:
          "Direct support for Arabic data with automatic field processing",
      },
    },
    footer: {
      copyright:
        "© 2025 Results. Built with Next.js, TypeScript & Tailwind CSS.",
      subtitle:
        "Fast results search with smart matching and optimized caching.",
    },
    metadata: {
      title: "Results - Search Results",
      description:
        "Fast and smart results search system with Arabic names support",
    },
  },
} as const;

export type EnglishTranslations = typeof en;
