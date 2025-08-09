import * as XLSX from "xlsx";
import { DatabaseRecord } from "@/types";
import { v4 as uuidv4 } from "uuid";
import { z } from "zod";
import { getFieldMappings, t } from "@/lib/i18n";

/**
 * Schema for validating XLSX row data
 */
const RecordSchema = z
  .object({
    seating_no: z
      .union([
        z.string(),
        z.number().transform(String),
        z.undefined().transform(() => t().data.unknownSeatingNumber),
      ])
      .optional()
      .default(t().data.unknownSeatingNumber),
    arabic_name: z
      .union([
        z.string().min(1, "Arabic name is required"),
        z.undefined().transform(() => t().data.unknownName),
      ])
      .optional()
      .default(t().data.unknownName),
    total_degree: z
      .union([
        z.number(),
        z.string().transform((val) => {
          const num = parseFloat(val);
          return isNaN(num) ? 0 : num;
        }),
        z.undefined().transform(() => 0),
      ])
      .optional()
      .default(0),
  })
  .passthrough(); // Allow additional fields

/**
 * XLSX Database processor for converting Excel files to structured data
 */
export class XLSXProcessor {
  /**
   * Process an XLSX file buffer and return structured records
   */
  static async processFile(buffer: Buffer): Promise<{
    records: DatabaseRecord[];
    errors: string[];
  }> {
    const errors: string[] = [];
    const records: DatabaseRecord[] = [];

    try {
      // Read the workbook
      const workbook = XLSX.read(buffer, { type: "buffer" });

      if (!workbook.SheetNames.length) {
        errors.push("No sheets found in the Excel file");
        return { records, errors };
      }

      // Process the first sheet (can be extended to handle multiple sheets)
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      if (!worksheet) {
        errors.push(`Sheet "${sheetName}" not found`);
        return { records, errors };
      }

      // Convert sheet to JSON with header row as keys
      const rawData = XLSX.utils.sheet_to_json(worksheet, {
        header: 1, // Use first row as headers
        blankrows: false,
      }) as unknown[][];

      if (rawData.length < 2) {
        errors.push("File must contain at least a header row and one data row");
        return { records, errors };
      }

      // Extract headers and normalize them
      const headers = rawData[0].map((header: unknown) =>
        String(header).toLowerCase().trim().replace(/\s+/g, "_")
      );

      // Process data rows
      for (let i = 1; i < rawData.length; i++) {
        const row = rawData[i];

        if (!row || row.every((cell) => !cell)) {
          continue; // Skip empty rows
        }

        try {
          // Create an object from the row data
          const rowData: Record<string, unknown> = {};
          headers.forEach((header, index) => {
            const value = row[index];
            if (value !== undefined && value !== null && value !== "") {
              rowData[header] = String(value).trim();
            }
          });

          // Map common field variations to standard fields
          const mappedData = XLSXProcessor.mapFields(rowData);

          // Validate the record
          const validatedData = RecordSchema.parse(mappedData);

          // Create a full database record
          const record: DatabaseRecord = {
            id: uuidv4(),
            seating_no: validatedData.seating_no,
            arabic_name: validatedData.arabic_name,
            total_degree: validatedData.total_degree,
            percentage:
              Math.round((validatedData.total_degree / 320) * 100 * 100) / 100, // Round to 2 decimal places
            ranking: 0, // Will be calculated after all records are processed
            createdAt: new Date(),
            updatedAt: new Date(),
          };

          // Filter out records with invalid scores (above 320 or below 0)
          if (record.total_degree > 320 || record.total_degree < 0) {
            errors.push(
              `Row ${i + 1}: Invalid score ${
                record.total_degree
              }. Scores must be between 0 and 320.`
            );
            continue; // Skip this record
          }

          records.push(record);
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown validation error";
          errors.push(`Row ${i + 1}: ${errorMessage}`);
        }
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown processing error";
      errors.push(`File processing error: ${errorMessage}`);
    }

    // Calculate rankings based on total_degree (higher scores get better rankings)
    records.sort((a, b) => b.total_degree - a.total_degree);
    records.forEach((record, index) => {
      record.ranking = index + 1;
    });

    return { records, errors };
  }

  /**
   * Map common field variations to our standard schema
   */
  private static mapFields(
    data: Record<string, unknown>
  ): Record<string, unknown> {
    const mapped: Record<string, unknown> = {};

    // Define field mappings with various possible column names
    const fieldMappings = getFieldMappings();

    // Map each field
    for (const [targetField, possibleNames] of Object.entries(fieldMappings)) {
      let value: unknown = undefined;

      // Try to find the value using any of the possible column names
      for (const possibleName of possibleNames) {
        if (
          data[possibleName] !== undefined &&
          data[possibleName] !== null &&
          data[possibleName] !== ""
        ) {
          value = data[possibleName];
          break;
        }
      }

      // Set the mapped value
      mapped[targetField] = value;
    }

    return mapped;
  }

  /**
   * Export records to XLSX buffer
   */
  static exportToXLSX(records: DatabaseRecord[]): Buffer {
    const worksheet = XLSX.utils.json_to_sheet(
      records.map((record) => ({
        ID: record.id,
        "Seating No": record.seating_no,
        "Arabic Name": record.arabic_name,
        "Total Degree": record.total_degree,
        Percentage: record.percentage,
        Ranking: record.ranking,
        "Created At": record.createdAt.toISOString(),
        "Updated At": record.updatedAt.toISOString(),
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Records");

    return XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });
  }

  /**
   * Validate XLSX file format
   */
  static validateFile(buffer: Buffer): { valid: boolean; error?: string } {
    try {
      const workbook = XLSX.read(buffer, { type: "buffer" });

      if (!workbook.SheetNames.length) {
        return { valid: false, error: "No sheets found in file" };
      }

      return { valid: true };
    } catch (error) {
      return {
        valid: false,
        error: error instanceof Error ? error.message : "Invalid file format",
      };
    }
  }
}
