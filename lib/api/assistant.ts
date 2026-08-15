import { ChatMessage, GuidelineSource } from "@/lib/types";
import { mockRequest } from "./mockClient";

export const SUGGESTED_QUESTIONS = [
  "What documents are missing?",
  "Why was my document flagged?",
  "What eligibility criteria were checked?",
  "Explain my application status.",
  "What should I correct?",
];

interface AssistantResponse {
  answer: string;
  sources: GuidelineSource[];
}

function matchResponse(question: string): AssistantResponse {
  const q = question.toLowerCase();

  if (q.includes("missing")) {
    return {
      answer:
        "All four required documents have been uploaded. One document, your Domicile Certificate, has a validation warning that needs your attention before a final result can be confirmed.",
      sources: [
        { title: "Document Requirements", section: "Required Documents" },
      ],
    };
  }
  if (q.includes("flag") || q.includes("warning")) {
    return {
      answer:
        "Your Domicile Certificate was flagged because the extracted name does not match the name found on your other uploaded documents. Please review the document and re-upload a corrected copy if needed.",
      sources: [
        { title: "Document Requirements", section: "Identity Consistency Checks" },
      ],
    };
  }
  if (q.includes("criteria") || q.includes("eligib")) {
    return {
      answer:
        "The configured eligibility engine checked three deterministic criteria for this scholarship: income requirement, academic requirement, and domicile requirement. All three were satisfied. A separate document-verification check is currently pending your review, which is why the overall result shows as Needs Review rather than a final decision.",
      sources: [
        { title: "Scholarship Eligibility Guidelines", section: "Eligibility Criteria" },
        { title: "Income Requirement Guidelines" },
      ],
    };
  }
  if (q.includes("status")) {
    return {
      answer:
        "Your application SCH-2026-00124 has all documents uploaded, 3 of 4 documents fully verified, and is currently marked Needs Review pending confirmation of your Domicile Certificate.",
      sources: [{ title: "Scholarship Eligibility Guidelines" }],
    };
  }
  if (q.includes("correct")) {
    return {
      answer:
        "Based on the current validation results, correcting the name mismatch on your Domicile Certificate is the only outstanding action. You can replace the document from the My Documents page.",
      sources: [{ title: "Document Requirements", section: "Resubmission" }],
    };
  }

  return {
    answer:
      "I don't have enough verified information to answer that with certainty yet. I can help with questions about your uploaded documents, eligibility criteria, or application status.",
    sources: [],
  };
}

export async function sendAssistantMessage(question: string): Promise<ChatMessage> {
  // TODO: replace with POST {API_BASE_URL}/assistant/message
  // Backend flow: retrieve relevant guideline chunks (RAG) -> pass to LLM -> return answer + sources
  const { answer, sources } = matchResponse(question);
  return mockRequest(
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content: answer,
      sources,
      createdAt: new Date().toISOString(),
    },
    1100
  );
}
