import Link from "next/link";
import {
  ScanLine,
  ShieldCheck,
  Sparkles,
  Lock,
  ArrowRight,
  Upload,
  ScanEye,
  CheckCircle2,
  Gauge,
  Compass,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const WORKFLOW = [
  { label: "Upload", icon: Upload },
  { label: "OCR", icon: ScanLine },
  { label: "Validate", icon: CheckCircle2 },
  { label: "Analyze", icon: Gauge },
  { label: "Understand", icon: Compass },
];

const FEATURES = [
  {
    icon: ScanEye,
    title: "Document Intelligence",
    body: "Extract useful information from uploaded documents using OCR built for government forms and certificates.",
  },
  {
    icon: Gauge,
    title: "Eligibility Assistance",
    body: "Analyze document information against configured service requirements with a transparent, rule-based engine.",
  },
  {
    icon: Sparkles,
    title: "AI Assistant",
    body: "Ask questions about your application and the relevant guidelines behind every decision.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    body: "Documents are handled through controlled access and temporary storage, with deletion policies you can see.",
  },
];

export default function LandingPage() {
  return (
    <div className="bg-surface-muted">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-accent-lime font-display text-sm font-bold text-ink-950">
            F
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink-950">
            FormWise
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost">Log in</Button>
          </Link>
          <Link href="/register">
            <Button variant="primary">Get Started</Button>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 pb-16 pt-10 text-center md:pb-24 md:pt-16">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-medium text-ink-700 shadow-card animate-rise">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-600" />
          Secure AI-Powered Document &amp; Eligibility Assistant
        </div>
        <h1 className="animate-rise font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink-950 md:text-6xl" style={{ animationDelay: "60ms" }}>
          Secure your documents.
          <br />
          Simplify your eligibility.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl animate-rise text-balance text-lg leading-relaxed text-ink-700" style={{ animationDelay: "120ms" }}>
          Upload your documents, let AI extract and validate the required information,
          and understand your eligibility through a secure AI-assisted workflow.
        </p>
        <div className="mt-8 flex animate-rise flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "180ms" }}>
          <Link href="/register">
            <Button size="md" className="px-6 py-3 text-[15px]">
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button variant="secondary" size="md" className="px-6 py-3 text-[15px]">
              How It Works
            </Button>
          </Link>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl px-6 pb-20">
        <Card className="animate-rise p-6 md:p-10">
          <p className="mb-6 text-center text-sm font-medium uppercase tracking-wide text-ink-500">
            How it works
          </p>
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            {WORKFLOW.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="flex items-center gap-4 md:flex-1">
                  <div className="flex flex-col items-center gap-2 md:flex-1">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-white ring-1 ring-line">
                      <Icon className="h-6 w-6 text-brand-600" strokeWidth={1.75} />
                    </div>
                    <span className="text-sm font-medium text-ink-800">{step.label}</span>
                  </div>
                  {i < WORKFLOW.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 shrink-0 text-ink-500/40 md:block" />
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-5 sm:grid-cols-2">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title} className="p-6 transition-transform duration-200 hover:-translate-y-0.5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-ink-950 text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mb-2 font-display text-base font-semibold text-ink-950">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-600">{f.body}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-line py-8 text-center text-xs text-ink-500">
        FormWise is a demonstration platform. Documents are processed under a
        configured retention policy and are not shared outside your application.
      </footer>
    </div>
  );
}
