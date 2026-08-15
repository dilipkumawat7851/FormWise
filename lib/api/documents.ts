import {
  RequiredDocument,
  ExtractedField,
  ValidationResult,
} from "@/lib/types";
import { mockRequest } from "./mockClient";

export const SCHOLARSHIP_REQUIRED_DOCUMENTS: RequiredDocument[] = [
  { id: "doc_income", label: "Income Certificate", status: "REQUIRED" },
  { id: "doc_marks", label: "Marksheet", status: "REQUIRED" },
  { id: "doc_caste", label: "Caste Certificate", status: "REQUIRED" },
  {
    id: "doc_domicile",
    label: "Domicile Certificate",
    status: "REQUIRED",
    optional: true,
  },
];

const ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const MAX_SIZE_MB = 10;

export interface UploadValidationError {
  message: string;
}

export function validateFileForUpload(
  file: File,
  alreadyUploadedNames: string[]
): UploadValidationError | null {
  if (file.size === 0) {
    return { message: "This file appears to be empty. Please choose a different file." };
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { message: "Unsupported file type. Please upload PDF, JPG or PNG." };
  }
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return { message: `File is too large. Maximum size is ${MAX_SIZE_MB}MB.` };
  }
  if (alreadyUploadedNames.includes(file.name)) {
    return { message: "This document appears to have already been uploaded." };
  }
  return null;
}

export async function uploadDocument(
  documentId: string,
  file: File
): Promise<{ documentId: string; fileName: string; fileSizeLabel: string }> {
  // TODO: replace with multipart POST {API_BASE_URL}/documents/upload -> AWS S3 via backend
  const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
  return mockRequest(
    { documentId, fileName: file.name, fileSizeLabel: `${sizeMb} MB` },
    900
  );
}

export async function processDocument(documentId: string): Promise<{ status: "OCR_COMPLETED" }> {
  // TODO: replace with POST {API_BASE_URL}/documents/{id}/process -> triggers OCR service
  return mockRequest({ status: "OCR_COMPLETED" }, 1400);
}

const MOCK_EXTRACTIONS: Record<string, ExtractedField[]> = {
  doc_income: [
    { field: "Name", value: "Rahul Sharma", confidence: "high" },
    { field: "Annual Income", value: "₹1,80,000", confidence: "low" },
    { field: "Certificate Number", value: "INC12345", confidence: "high" },
    { field: "Issue Date", value: "12 June 2026", confidence: "medium" },
  ],
  doc_marks: [
    { field: "Name", value: "Rahul Sharma", confidence: "high" },
    { field: "Roll Number", value: "22-CS-1042", confidence: "high" },
    { field: "Percentage", value: "86.4%", confidence: "high" },
    { field: "Board", value: "State Board of Secondary Education", confidence: "medium" },
  ],
  doc_caste: [
    { field: "Name", value: "Rahul Sharma", confidence: "high" },
    { field: "Category", value: "OBC", confidence: "high" },
    { field: "Certificate Number", value: "CC-88213", confidence: "medium" },
  ],
  doc_domicile: [
    { field: "Name", value: "R. Sharma", confidence: "low" },
    { field: "State", value: "Rajasthan", confidence: "high" },
  ],
};

export async function getExtractionResult(
  documentId: string
): Promise<ExtractedField[]> {
  // TODO: replace with GET {API_BASE_URL}/documents/{id}/extraction (RAG/OCR pipeline output)
  return mockRequest(MOCK_EXTRACTIONS[documentId] ?? [], 900);
}

const MOCK_VALIDATIONS: Record<string, ValidationResult> = {
  doc_income: {
    documentLabel: "Income Certificate",
    status: "VERIFIED",
    checks: [
      { label: "Name detected", passed: true },
      { label: "Certificate number detected", passed: true },
      { label: "Issue date detected", passed: true },
      { label: "Required information detected", passed: true },
    ],
  },
  doc_marks: {
    documentLabel: "Marksheet",
    status: "VERIFIED",
    checks: [
      { label: "Name detected", passed: true },
      { label: "Roll number detected", passed: true },
      { label: "Percentage detected", passed: true },
    ],
  },
  doc_caste: {
    documentLabel: "Caste Certificate",
    status: "VERIFIED",
    checks: [
      { label: "Name detected", passed: true },
      { label: "Category detected", passed: true },
    ],
  },
  doc_domicile: {
    documentLabel: "Domicile Certificate",
    status: "WARNING",
    checks: [
      { label: "Name detected", passed: true },
      { label: "Name matches other documents", passed: false },
    ],
    warningMessage:
      "The name found in this document does not match the name in another uploaded document.",
  },
};

export async function validateDocument(documentId: string): Promise<ValidationResult> {
  // TODO: replace with POST {API_BASE_URL}/documents/{id}/validate
  return mockRequest(
    MOCK_VALIDATIONS[documentId] ?? {
      documentLabel: "Document",
      status: "VERIFIED",
      checks: [],
    },
    900
  );
}

export async function deleteDocument(documentId: string): Promise<{ deleted: true }> {
  // TODO: replace with DELETE {API_BASE_URL}/documents/{id}
  return mockRequest({ deleted: true }, 500);
}

export async function getDocuments(): Promise<RequiredDocument[]> {
  // TODO: replace with GET {API_BASE_URL}/documents
  return mockRequest(
    [
      {
        id: "doc_income",
        label: "Income Certificate",
        status: "VERIFIED",
        fileName: "Income_Certificate.pdf",
        fileSizeLabel: "2.4 MB",
        uploadedAt: "15 Aug 2026",
        expiresInLabel: "23h 42m",
      },
      {
        id: "doc_marks",
        label: "Marksheet",
        status: "VERIFIED",
        fileName: "Marksheet_2026.pdf",
        fileSizeLabel: "1.1 MB",
        uploadedAt: "15 Aug 2026",
        expiresInLabel: "23h 55m",
      },
      {
        id: "doc_caste",
        label: "Caste Certificate",
        status: "VERIFIED",
        fileName: "Caste_Certificate.jpg",
        fileSizeLabel: "0.8 MB",
        uploadedAt: "15 Aug 2026",
        expiresInLabel: "24h 02m",
      },
      {
        id: "doc_domicile",
        label: "Domicile Certificate",
        status: "WARNING",
        fileName: "Domicile.pdf",
        fileSizeLabel: "1.6 MB",
        uploadedAt: "15 Aug 2026",
        expiresInLabel: "20h 11m",
      },
    ],
    500
  );
}
