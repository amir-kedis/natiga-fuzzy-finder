/**
 * Arabic language strings for the Natiga application
 * Contains all user-facing text in Arabic
 */

export const ar = {
  // Search functionality
  search: {
    placeholder: "ابحث بالاسم العربي...",
    searchFailed: "فشل البحث",
    searchExecutionFailed: "فشل في تنفيذ البحث",
    searchAccuracy: "دقة البحث",
    resultsFound: (count: number) => `تم العثور على ${count} نتيجة`,
  },

  // Results display
  results: {
    noResults: "لا توجد نتائج",
    noResultsHint: "جرب البحث باسم مختلف أو تأكد من وجود البيانات",
    oldSystem: "نظام قديم",
  },

  // Distribution graph
  distribution: {
    title: "توزيع الدرجات",
    students: "الطلاب",
    yourPosition: "موقعك",
    studentCount: "طالب",
    loadingError: "فشل في تحميل بيانات التوزيع",
  },

  // Data processing
  data: {
    unknownSeatingNumber: "غير محدد",
    unknownName: "اسم غير محدد",
  },

  // Field mappings for XLSX processing
  fields: {
    seatingNumber: {
      arabic: ["رقم الجلوس", "رقم_الجلوس", "الجلوس", "جلوس"],
    },
    studentName: {
      arabic: ["الاسم", "اسم الطالب", "الاسم الكامل", "اسم"],
    },
    totalDegree: {
      arabic: ["الدرجة الكلية", "الدرجة", "النتيجة", "درجة", "مجموع"],
    },
  },

  // API error messages
  api: {
    noDataAvailable: "لا توجد بيانات متاحة. يرجى رفع ملف XLSX أولاً.",
    noValidScores: "لم يتم العثور على درجات صالحة",
    distributionCalculationFailed: "فشل في حساب التوزيع",
    fileLoadError: "فشل في تحميل ملف النتائج",
    fileNotFound: "ملف natiga.xlsx غير موجود في مجلد public",
    dataFetchFailed: "فشل في جلب البيانات",
    invalidScore: (score: number) =>
      `درجة غير صالحة ${score}. يجب أن تكون الدرجات بين 0 و 320.`,
  },

  // Common UI elements
  ui: {
    loading: "جارِ التحميل...",
    error: "خطأ",
    retry: "إعادة المحاولة",
  },

  // Page content
  page: {
    header: {
      title: "نتيجة",
      subtitle: "ابحث عن نتيجة بالاسم ثانوية عامة 2025",
      dataLoaded: "قاعدة البيانات جاهزة",
    },
    welcome: {
      title: "ابحث عن نتيجة",
      description:
        "ابحث عن نتيجة باستخدام الاسم العربي للحصول على رقم الجلوس والدرجة الكلية. النظام يدعم البحث الذكي حتى مع الأخطاء الإملائية.",
      loadingData: "جاري تحميل البيانات...",
      dataNotLoaded:
        "لم يتم تحميل البيانات حاول مجدداً",
      searchInstructions: {
        title: "كيفية البحث",
        description:
          "اكتب الاسم العربي أو جزء منه للبحث عن النتيجة. يمكنك أيضاً البحث برقم الجلوس.",
      },
    },
    features: {
      smartSearch: {
        title: "بحث ذكي",
        description:
          "بحث بالخطاء الاملائية او فقط جزء من الاسم",
      },
      fast: {
        title: "سريع",
        description: "بحث سريع وشامل",
      },
      comprehensive: {
        title: "معلومات مهمة",
        description: "ترتيب تقريبي وتوزيع الدرجات",
      },
    },
    footer: {
      copyright:
        "© 2025",
      subtitle: "",
    },
    metadata: {
      title: "نتيجة - بحث النتائج",
      description: "نظام بحث سريع وذكي للنتائج مع دعم الأسماء العربية",
    },
  },
} as const;

export type ArabicTranslations = typeof ar;
