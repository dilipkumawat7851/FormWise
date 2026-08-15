import Link from "next/link";
import { FileQuestion } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-surface-muted px-6 text-center">
      <FileQuestion className="h-10 w-10 text-ink-500/50" />
      <p className="font-display text-xl font-semibold text-ink-950">Page not found</p>
      <p className="max-w-sm text-sm text-ink-600">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link href="/dashboard">
        <Button size="sm">Back to Dashboard</Button>
      </Link>
    </div>
  );
}
