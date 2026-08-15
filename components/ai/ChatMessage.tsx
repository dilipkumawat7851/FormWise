import { motion } from "framer-motion";
import clsx from "clsx";
import { ChatMessage as ChatMessageType } from "@/lib/types";
import SourceCard from "./SourceCard";

export default function ChatMessage({ message }: { message: ChatMessageType }) {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={clsx("flex", isUser ? "justify-end" : "justify-start")}
    >
      <div className={clsx("max-w-[85%] space-y-2", isUser && "flex flex-col items-end")}>
        <div
          className={clsx(
            "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
            isUser
              ? "rounded-br-sm bg-ink-950 text-white"
              : "rounded-bl-sm border border-line bg-white text-ink-900"
          )}
        >
          {message.content}
        </div>
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="w-full space-y-1.5">
            <p className="text-[11px] font-medium uppercase tracking-wide text-ink-500">
              Answer generated using
            </p>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {message.sources.map((s) => (
                <SourceCard key={s.title + (s.section ?? "")} source={s} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
