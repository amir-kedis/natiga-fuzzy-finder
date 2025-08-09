"use client";

import { useState, useCallback } from "react";
import {
  Upload,
  X,
  FileSpreadsheet,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onUploadSuccess?: (data: {
    recordsProcessed: number;
    errors: string[];
    fileName: string;
  }) => void;
  onUploadError?: (error: string) => void;
}

export default function FileUpload({
  onUploadSuccess,
  onUploadError,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
    details?: string[];
  }>({ type: null, message: "" });

  const handleFile = useCallback(
    async (file: File) => {
      setIsUploading(true);
      setUploadStatus({ type: null, message: "" });

      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (result.success) {
          setUploadStatus({
            type: "success",
            message: result.message || "File uploaded successfully",
            details: result.data?.errors?.length
              ? result.data.errors
              : undefined,
          });
          onUploadSuccess?.(result.data);
        } else {
          setUploadStatus({
            type: "error",
            message: result.error || "Upload failed",
          });
          onUploadError?.(result.error || "Upload failed");
        }
      } catch {
        const errorMessage = "Failed to upload file";
        setUploadStatus({
          type: "error",
          message: errorMessage,
        });
        onUploadError?.(errorMessage);
      } finally {
        setIsUploading(false);
      }
    },
    [onUploadSuccess, onUploadError]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      const xlsxFile = files.find(
        (file) =>
          file.name.toLowerCase().endsWith(".xlsx") ||
          file.name.toLowerCase().endsWith(".xls")
      );

      if (xlsxFile) {
        handleFile(xlsxFile);
      } else {
        setUploadStatus({
          type: "error",
          message: "Please upload an Excel file (.xlsx or .xls)",
        });
      }
    },
    [handleFile]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const clearStatus = () => {
    setUploadStatus({ type: null, message: "" });
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 text-center transition-colors",
          isDragging
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 hover:border-gray-400",
          isUploading && "opacity-50 pointer-events-none"
        )}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={isUploading}
        />

        <div className="space-y-4">
          {isUploading ? (
            <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto" />
          ) : (
            <FileSpreadsheet className="w-12 h-12 text-gray-400 mx-auto" />
          )}

          <div>
            <p className="text-lg font-medium text-gray-900">
              {isUploading ? "Processing..." : "Upload Excel File"}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Drag and drop your .xlsx or .xls file here, or click to browse
            </p>
          </div>

          {!isUploading && (
            <div className="flex items-center justify-center">
              <Upload className="w-4 h-4 text-gray-400 mr-2" />
              <span className="text-sm text-gray-500">Max file size: 30MB</span>
            </div>
          )}
        </div>
      </div>

      {uploadStatus.type && (
        <div
          className={cn(
            "mt-4 p-4 rounded-lg border",
            uploadStatus.type === "success"
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-red-50 border-red-200 text-red-800"
          )}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-2">
              {uploadStatus.type === "success" ? (
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              )}
              <div>
                <p className="font-medium">{uploadStatus.message}</p>
                {uploadStatus.details && uploadStatus.details.length > 0 && (
                  <div className="mt-2">
                    <p className="text-sm font-medium">Processing warnings:</p>
                    <ul className="text-sm mt-1 space-y-1">
                      {uploadStatus.details.slice(0, 5).map((detail, index) => (
                        <li key={index} className="text-xs">
                          • {detail}
                        </li>
                      ))}
                      {uploadStatus.details.length > 5 && (
                        <li className="text-xs">
                          • ... and {uploadStatus.details.length - 5} more
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={clearStatus}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
