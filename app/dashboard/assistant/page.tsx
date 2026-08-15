import Card from "@/components/ui/Card";
import ChatWindow from "@/components/ai/ChatWindow";

export default function AssistantPage() {
  return (
    <div className="flex h-[calc(100vh-8.5rem)] flex-col space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
          Document &amp; Eligibility Assistant
        </h1>
        <p className="mt-1 text-sm text-ink-600">
          Ask questions about your uploaded documents, application status, eligibility criteria and relevant guidelines.
        </p>
      </div>
      <Card className="flex-1 overflow-hidden p-6">
        <ChatWindow />
      </Card>
    </div>
  );
}
