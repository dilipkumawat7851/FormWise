"use client";

import { useRef, useState, DragEvent } from "react";
import { UploadCloud } from "lucide-react";
import clsx from "clsx";

export default function DocumentUploader({
  onFilesSelected,
  disabled,
}: {
  onFilesSelected: (files: FileList) => void;
  disabled?: boolean;
}) {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragActive(false);
    if (disabled) return;
    if (e.dataTransfer.files?.length) onFilesSelected(e.dataTransfer.files);
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => !disabled && inputRef.current?.click()}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !disabled) inputRef.current?.click();
      }}
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDragActive(true);
      }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
      aria-disabled={disabled}
      className={clsx(
        "focus-ring flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors",
        dragActive ? "border-brand-500 bg-brand-50" : "border-line bg-surface-muted hover:border-ink-900/20",
        disabled && "cursor-not-allowed opacity-50"
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ink-950 text-white">
        <UploadCloud className="h-6 w-6" />
      </div>
      <p className="font-display text-base font-semibold text-ink-950">Upload your documents</p>
      <p className="mt-1 text-sm text-ink-600">Upload PDF, JPG or PNG files.</p>
      <p className="mt-4 text-xs font-medium text-brand-600">Drag and drop or click to browse</p>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.jpg,.jpeg,.png"
        className="sr-only"
        disabled={disabled}
        onChange={(e) => e.target.files && onFilesSelected(e.target.files)}
      />
    </div>
  );
}
