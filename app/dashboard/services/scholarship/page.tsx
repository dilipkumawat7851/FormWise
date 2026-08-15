"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Circle,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  BookOpen,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Progress from "@/components/ui/Progress";
import ApplicationProgress from "@/components/eligibility/ApplicationProgress";
import DocumentUploader from "@/components/documents/DocumentUploader";
import DocumentStatusBadge from "@/components/documents/DocumentStatus";
import ExtractionResults from "@/components/documents/ExtractionResults";
import EligibilityResultHero from "@/components/eligibility/EligibilityResult";
import EligibilityCriteria from "@/components/eligibility/EligibilityCriteria";
import {
  SCHOLARSHIP_REQUIRED_DOCUMENTS,
  validateFileForUpload,
  uploadDocument,
  processDocument,
  getExtractionResult,
  validateDocument,
} from "@/lib/api/documents";
import { getEligibilityResult } from "@/lib/api/eligibility";
import {
  RequiredDocument,
  ExtractedField,
  ValidationResult,
  EligibilityResult as EligibilityResultType,
} from "@/lib/types";

type Stage = "documents" | "processing" | "ocr" | "validation" | "eligibility" | "result";

const PIPELINE_STEPS = [
  "Document uploaded",
  "OCR completed",
  "Extracting information",
  "Validating document",
  "Eligibility analysis",
];

export default function ScholarshipPage() {
  const [stage, setStage] = useState<Stage>("documents");
  const [docs, setDocs] = useState<RequiredDocument[]>(SCHOLARSHIP_REQUIRED_DOCUMENTS);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [pipelineStepIndex, setPipelineStepIndex] = useState(0);
  const [extraction, setExtraction] = useState<ExtractedField[]>([]);
  const [validationResults, setValidationResults] = useState<ValidationResult[]>([]);
  const [eligibility, setEligibility] = useState<EligibilityResultType | null>(null);

  const allUploaded = docs.filter((d) => !d.optional).every((d) => d.status !== "REQUIRED");
  const uploadedNames = docs.filter((d) => d.fileName).map((d) => d.fileName!) as string[];

  function progressStepFor(stage: Stage) {
    switch (stage) {
      case "documents":
        return 1;
      case "processing":
        return 2;
      case "ocr":
        return 3;
      case "validation":
        return 3;
      case "eligibility":
        return 4;
      case "result":
        return 5;
    }
  }

  async function handleFiles(files: FileList) {
    setUploadError(null);
    const pendingDoc = docs.find((d) => d.status === "REQUIRED");
    if (!pendingDoc) return;

    const file = files[0];
    const error = validateFileForUpload(file, uploadedNames);
    if (error) {
      setUploadError(error.message);
      return;
    }

    setDocs((prev) =>
      prev.map((d) => (d.id === pendingDoc.id ? { ...d, status: "UPLOADED" } : d))
    );
    const result = await uploadDocument(pendingDoc.id, file);
    setDocs((prev) =>
      prev.map((d) =>
        d.id === pendingDoc.id
          ? { ...d, fileName: result.fileName, fileSizeLabel: result.fileSizeLabel }
          : d
      )
    );
  }

  async function runPipeline() {
    setStage("processing");
    for (let i = 0; i < PIPELINE_STEPS.length; i++) {
      setPipelineStepIndex(i);
      await new Promise((r) => setTimeout(r, 750));
    }

    // Run mock pipeline calls for each uploaded document
    const results: ExtractedField[] = [];
    const validations: ValidationResult[] = [];
    for (const doc of docs) {
      if (!doc.fileName) continue;
      await processDocument(doc.id);
      const fields = await getExtractionResult(doc.id);
      results.push(...fields);
      const validation = await validateDocument(doc.id);
      validations.push(validation);
    }
    setExtraction(results);
    setValidationResults(validations);
    setDocs((prev) =>
      prev.map((d) => {
        const v = validations.find((_, idx) => docs[idx]?.id === d.id);
        return d.fileName ? { ...d, status: v?.status ?? "VERIFIED" } : d;
      })
    );
    setStage("ocr");
  }

  async function runEligibility() {
    setStage("eligibility");
    const result = await getEligibilityResult();
    setEligibility(result);
    setStage("result");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
          Scholarship Eligibility Assistant
        </h1>
        <p className="mt-1 text-sm text-ink-600">
          Upload the required documents to check your eligibility.
        </p>
      </div>

      <Card className="p-4">
        <ApplicationProgress currentStep={progressStepFor(stage)} />
      </Card>

      <AnimatePresence mode="wait">
        {stage === "documents" && (
          <motion.div
            key="documents"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid gap-4 lg:grid-cols-5"
          >
            <Card className="p-6 lg:col-span-2">
              <p className="mb-4 text-sm font-semibold text-ink-900">Required Documents</p>
              <ul className="space-y-3">
                {docs.map((d) => (
                  <li key={d.id} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {d.status === "REQUIRED" ? (
                        <Circle className="h-4 w-4 text-ink-500/40" />
                      ) : (
                        <Check className="h-4 w-4 text-brand-600" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-ink-900">{d.label}</p>
                        <p className="text-xs text-ink-500">
                          {d.optional ? "Optional" : "Required"}
                        </p>
                      </div>
                    </div>
                    <DocumentStatusBadge status={d.status} />
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 lg:col-span-3">
              <DocumentUploader onFilesSelected={handleFiles} disabled={allUploaded} />
              {uploadError && (
                <p role="alert" className="mt-3 text-sm font-medium text-accent-rose">
                  {uploadError}
                </p>
              )}
              {docs.some((d) => d.fileName) && (
                <div className="mt-6 space-y-2">
                  {docs
                    .filter((d) => d.fileName)
                    .map((d) => (
                      <div
                        key={d.id}
                        className="flex items-center justify-between rounded-xl border border-line px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-ink-900">{d.fileName}</p>
                          <p className="text-xs text-ink-500">
                            {d.fileSizeLabel} • {d.label}
                          </p>
                        </div>
                        <DocumentStatusBadge status={d.status} />
                      </div>
                    ))}
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <Button disabled={!allUploaded} onClick={runPipeline}>
                  Continue <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {stage === "processing" && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <Card className="mx-auto max-w-lg p-8 text-center">
              <p className="mb-1 font-display text-lg font-semibold text-ink-950">
                Analyzing your documents
              </p>
              <p className="mb-6 text-sm text-ink-600">
                {docs.filter((d) => d.fileName).length} documents in queue
              </p>
              <ul className="space-y-3 text-left">
                {PIPELINE_STEPS.map((step, i) => {
                  const done = i < pipelineStepIndex;
                  const active = i === pipelineStepIndex;
                  return (
                    <li key={step} className="flex items-center gap-3">
                      {done && <Check className="h-4 w-4 shrink-0 text-brand-600" />}
                      {active && <Loader2 className="h-4 w-4 shrink-0 animate-spin text-ink-900" />}
                      {!done && !active && <Circle className="h-4 w-4 shrink-0 text-ink-500/30" />}
                      <span
                        className={
                          done
                            ? "text-sm text-ink-500 line-through decoration-ink-300"
                            : active
                            ? "text-sm font-medium text-ink-950"
                            : "text-sm text-ink-500"
                        }
                      >
                        {step}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </motion.div>
        )}

        {stage === "ocr" && (
          <motion.div
            key="ocr"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="grid gap-4 lg:grid-cols-2">
              <Card className="flex items-center justify-center bg-surface-sunken p-6">
                <div className="flex aspect-[3/4] w-full max-w-xs flex-col items-center justify-center rounded-xl border border-dashed border-line bg-white text-center text-sm text-ink-500">
                  Document preview
                  <span className="mt-1 text-xs">(demonstration data)</span>
                </div>
              </Card>
              <Card className="p-6">
                <p className="mb-1 text-sm font-semibold text-ink-900">Extracted Information</p>
                <p className="mb-4 text-xs text-ink-500">
                  Values shown are mock OCR output for demonstration.
                </p>
                <ExtractionResults fields={extraction} />
              </Card>
            </div>

            <Card className="p-6">
              <p className="mb-4 text-sm font-semibold text-ink-900">Document Validation</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {validationResults.map((v) => (
                  <div key={v.documentLabel} className="rounded-xl border border-line p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="text-sm font-medium text-ink-900">{v.documentLabel}</p>
                      <Badge
                        tone={v.status === "VERIFIED" ? "success" : v.status === "WARNING" ? "warning" : "danger"}
                        dot
                      >
                        {v.status === "VERIFIED" ? "Verified" : v.status === "WARNING" ? "Warning" : "Failed"}
                      </Badge>
                    </div>
                    <ul className="space-y-1">
                      {v.checks.map((c) => (
                        <li key={c.label} className="flex items-center gap-2 text-xs text-ink-600">
                          {c.passed ? (
                            <Check className="h-3 w-3 text-brand-600" />
                          ) : (
                            <span className="text-accent-amber">⚠</span>
                          )}
                          {c.label}
                        </li>
                      ))}
                    </ul>
                    {v.warningMessage && (
                      <p className="mt-2 text-xs text-[#8A5B12]">{v.warningMessage}</p>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex justify-between">
              <Button variant="secondary" onClick={() => setStage("documents")}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              <Button onClick={runEligibility}>
                Run Eligibility Analysis <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        )}

        {stage === "eligibility" && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <Loader2 className="mb-4 h-8 w-8 animate-spin text-ink-900" />
            <p className="font-display text-base font-semibold text-ink-950">
              Running eligibility analysis
            </p>
            <p className="mt-1 text-sm text-ink-600">
              Checking document data against configured service rules...
            </p>
          </motion.div>
        )}

        {stage === "result" && eligibility && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <EligibilityResultHero status={eligibility.status} />

            <Card className="p-6">
              <EligibilityCriteria factors={eligibility.factors} />
            </Card>

            <Card className="flex items-start gap-3 p-5">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <div>
                <p className="text-sm font-medium text-ink-900">
                  Want a plain-language explanation?
                </p>
                <p className="mt-1 text-xs text-ink-500">
                  The AI Assistant can explain this result using the relevant government guidelines. It does not override the rule-based decision above.
                </p>
                <a href="/dashboard/assistant" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
                  Open AI Assistant <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </Card>

            <Card className="flex items-center gap-3 p-5">
              <BookOpen className="h-5 w-5 shrink-0 text-ink-500" />
              <p className="text-xs text-ink-600">
                Your documents are securely stored under the application&apos;s retention policy. Visit{" "}
                <a href="/dashboard/security" className="font-medium text-ink-900 underline underline-offset-2">
                  Security
                </a>{" "}
                to review retention and deletion controls.
              </p>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
