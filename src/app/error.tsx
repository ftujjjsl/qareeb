"use client";

import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[var(--background)]">
      <div className="max-w-md w-full text-center qareeb-card p-8 space-y-5">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#DC2626]/10 text-[#DC2626] flex items-center justify-center">
          <AlertTriangle className="w-7 h-7" />
        </div>
        <h1 className="text-xl font-extrabold text-[var(--foreground)]">
          حدث خطأ غير متوقع / Something went wrong
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Please try again or return to the homepage.
        </p>
        <button
          type="button"
          onClick={reset}
          className="qareeb-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Retry
        </button>
      </div>
    </div>
  );
}
