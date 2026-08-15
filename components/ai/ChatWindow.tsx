"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { Send, Loader2, Sparkles } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import ChatMessage from "./ChatMessage";
import SuggestedQuestions from "./SuggestedQuestions";
import { ChatMessage as ChatMessageType } from "@/lib/types";
import { sendAssistantMessage, SUGGESTED_QUESTIONS } from "@/lib/api/assistant";

export default function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessageType[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "I can help answer questions about your uploaded documents, application status, eligibility criteria, and relevant guidelines. What would you like to know?",
      createdAt: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function submitQuestion(question: string) {
    if (!question.trim() || loading) return;
    const userMsg: ChatMessageType = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    const reply = await sendAssistantMessage(question);
    setMessages((prev) => [...prev, reply]);
    setLoading(false);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    submitQuestion(input);
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 space-y-4 overflow-y-auto px-1 py-2">
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}
        </AnimatePresence>
        {loading && (
          <div className="flex items-center gap-2 text-xs text-ink-500">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Retrieving relevant guidelines...
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="mt-4 border-t border-line pt-4">
        <div className="mb-3">
          <SuggestedQuestions questions={SUGGESTED_QUESTIONS} onSelect={submitQuestion} />
        </div>
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 shrink-0 text-brand-500" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your application..."
            aria-label="Ask the AI assistant"
            className="focus-ring flex-1 rounded-full border border-line bg-surface-muted px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500/50"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="focus-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-950 text-white disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
