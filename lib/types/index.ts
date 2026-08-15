export type Role = "USER" | "ADMIN";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: Role;
}

export type DocumentStatus =
  | "REQUIRED"
  | "UPLOADED"
  | "PROCESSING"
  | "OCR_COMPLETED"
  | "EXTRACTING"
  | "VALIDATING"
  | "VERIFIED"
  | "WARNING"
  | "FAILED";

export interface RequiredDocument {
  id: string;
  label: string;
  optional?: boolean;
  status: DocumentStatus;
  fileName?: string;
  fileSizeLabel?: string;
  uploadedAt?: string;
  expiresInLabel?: string;
}

export interface ExtractedField {
  field: string;
  value: string;
  confidence: "high" | "medium" | "low";
}

export interface ValidationCheck {
  label: string;
  passed: boolean;
  detail?: string;
}

export interface ValidationResult {
  documentLabel: string;
  status: "VERIFIED" | "WARNING" | "FAILED";
  checks: ValidationCheck[];
  warningMessage?: string;
}

export type EligibilityStatus = "ELIGIBLE" | "NEEDS_REVIEW" | "NOT_ELIGIBLE";

export interface EligibilityFactor {
  label: string;
  satisfied: boolean;
  needsReview?: boolean;
  detail: string;
}

export interface EligibilityResult {
  status: EligibilityStatus;
  factors: EligibilityFactor[];
  generatedAt: string;
}

export interface GuidelineSource {
  title: string;
  section?: string;
  documentId?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: GuidelineSource[];
  createdAt: string;
}

export interface ApplicationSummary {
  id: string;
  serviceName: string;
  documentsTotal: number;
  documentsUploaded: number;
  verifiedCount: number;
  needsAttentionCount: number;
  eligibility: EligibilityStatus | "UNDER_ANALYSIS";
}

export interface AuditLogEntry {
  user: string;
  action: string;
  resource: string;
  timestamp: string;
  status: "Success" | "Failed";
}
