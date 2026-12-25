"use client";

import React from "react";
import { AlertTriangle, CheckCircle2, HelpCircle } from "lucide-react";
import { useApp } from "./AppProvider";
import { VerificationStatus } from "@/lib/types";

export function StatusBadge({ status }: { status: VerificationStatus }) {
  const { t } = useApp();

  if (status === "verified") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold bg-[#16A34A]/10 text-[#16A34A] border border-[#16A34A]/20">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        {t.status.verified}
      </span>
    );
  }
  if (status === "needs_review") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold bg-[#F59E0B]/10 text-[#B45309] dark:text-[#FBBF24] border border-[#F59E0B]/25">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
        {t.status.needs_review}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold bg-[#64748B]/10 text-[#475569] dark:text-[#CBD5E1] border border-[#64748B]/20">
      <HelpCircle className="w-3.5 h-3.5 shrink-0" />
      {t.status.unverified}
    </span>
  );
}
