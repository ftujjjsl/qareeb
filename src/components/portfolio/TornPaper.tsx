import React from "react";

interface TornPaperProps {
  variant?: "red" | "white" | "dark";
  edge?: "top" | "bottom" | "all" | "none";
  className?: string;
  children?: React.ReactNode;
  withTape?: boolean;
  tapePosition?: "top-left" | "top-right" | "top-center";
}

export function TornPaper({
  variant = "white",
  edge = "all",
  className = "",
  children,
  withTape = false,
  tapePosition = "top-center",
}: TornPaperProps) {
  const surfaceClass =
    variant === "red"
      ? "red-paper-surface"
      : variant === "dark"
      ? "dark-paper-surface border border-white/10"
      : "paper-surface";

  const edgeClass =
    edge === "top"
      ? "torn-edge-top"
      : edge === "bottom"
      ? "torn-edge-bottom"
      : edge === "all"
      ? "torn-edge-all"
      : "";

  const tapePosClass =
    tapePosition === "top-left"
      ? "-top-3 left-6 -rotate-6"
      : tapePosition === "top-right"
      ? "-top-3 right-6 rotate-6"
      : "-top-3 left-1/2 -translate-x-1/2 -rotate-2";

  return (
    <div className={`relative ${className}`}>
      {withTape && (
        <span
          aria-hidden="true"
          className={`tape-strip pointer-events-none absolute z-20 h-6 w-20 ${tapePosClass}`}
        />
      )}
      <div className={`relative ${surfaceClass} ${edgeClass}`}>{children}</div>
    </div>
  );
}
