/**
 * Internationalization utilities for the Natiga application
 * Provides centralized access to translations and language switching
 */

import { ar, type ArabicTranslations } from "./ar";
import { en } from "./en";

// Supported languages
export type SupportedLanguage = "ar" | "en";

// Use Arabic as the base type for consistency
export type Translations = ArabicTranslations;

// Translation objects
export const translations = {
  ar,
  en,
} as const;

// Current language (default to Arabic)
let currentLanguage: SupportedLanguage = "ar";

/**
 * Get the current language
 */
export const getCurrentLanguage = (): SupportedLanguage => currentLanguage;

/**
 * Set the current language
 */
export const setLanguage = (language: SupportedLanguage): void => {
  currentLanguage = language;
};

/**
 * Get translations for the current language
 */
export const t = () => translations[currentLanguage];

/**
 * Get translations for a specific language
 */
export const getTranslations = (language: SupportedLanguage) =>
  translations[language];

/**
 * Check if the current language is RTL
 */
export const isRTL = (): boolean => currentLanguage === "ar";

/**
 * Get the text direction for CSS
 */
export const getTextDirection = (): "rtl" | "ltr" => (isRTL() ? "rtl" : "ltr");

/**
 * Get field mappings for XLSX processing based on current language
 */
export const getFieldMappings = () => {
  const currentTranslations = t();

  return {
    seating_no: [
      "seating_no",
      "seating_number",
      "seeting_no",
      "seeting_number",
      "seat_no",
      "seat_number",
      // Arabic variants
      ...(currentLanguage === "ar" &&
      "arabic" in currentTranslations.fields.seatingNumber
        ? currentTranslations.fields.seatingNumber.arabic
        : []),
      "seating no",
      "seeting no",
      "seat no",
      "student no",
      "id",
      // English variants
      "Seating No",
      "Seeting No",
      "Seat No",
      "Student No",
      "ID",
    ],
    arabic_name: [
      "arabic_name",
      "name",
      "student_name",
      "full_name",
      // Arabic variants
      ...(currentLanguage === "ar" &&
      "arabic" in currentTranslations.fields.studentName
        ? currentTranslations.fields.studentName.arabic
        : []),
      "arabic name",
      "student name",
      "full name",
      // English variants
      "Arabic Name",
      "Student Name",
      "Full Name",
      "Name",
    ],
    total_degree: [
      "total_degree",
      "total",
      "degree",
      "score",
      "marks",
      // Arabic variants
      ...(currentLanguage === "ar" &&
      "arabic" in currentTranslations.fields.totalDegree
        ? currentTranslations.fields.totalDegree.arabic
        : []),
      "total degree",
      "total score",
      "final score",
      // English variants
      "Total Degree",
      "Total",
      "Degree",
      "Score",
      "Marks",
    ],
  };
};

// Export translations for direct access
export { ar, en };
