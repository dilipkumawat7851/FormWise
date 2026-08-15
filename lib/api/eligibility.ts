import { EligibilityResult, ApplicationSummary } from "@/lib/types";
import { mockRequest } from "./mockClient";

export async function getEligibilityResult(): Promise<EligibilityResult> {
  // TODO: replace with GET {API_BASE_URL}/applications/{id}/eligibility
  // This result is produced by a deterministic rule engine, not the LLM.
  return mockRequest(
    {
      status: "NEEDS_REVIEW",
      factors: [
        { label: "Income requirement", satisfied: true, detail: "Satisfied" },
        { label: "Academic requirement", satisfied: true, detail: "Satisfied" },
        { label: "Domicile requirement", satisfied: true, detail: "Satisfied" },
        {
          label: "Document verification",
          satisfied: false,
          needsReview: true,
          detail: "Needs review — name mismatch on Domicile Certificate",
        },
      ],
      generatedAt: new Date().toISOString(),
    },
    1600
  );
}

export async function getApplicationSummary(): Promise<ApplicationSummary> {
  // TODO: replace with GET {API_BASE_URL}/applications/{id}
  return mockRequest(
    {
      id: "SCH-2026-00124",
      serviceName: "Scholarship Eligibility",
      documentsTotal: 4,
      documentsUploaded: 4,
      verifiedCount: 3,
      needsAttentionCount: 1,
      eligibility: "UNDER_ANALYSIS",
    },
    500
  );
}
