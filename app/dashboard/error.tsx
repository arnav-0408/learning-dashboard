"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4">
      <div className="w-12 h-12 rounded-2xl bg-c-rose/10 flex items-center justify-center">
        <AlertTriangle size={20} className="text-c-rose" />
      </div>
      <div>
        <h2 className="font-mono text-sm text-slate-300 mb-1">Something went wrong</h2>
        <p className="text-xs text-slate-500 max-w-xs">{error.message}</p>
      </div>
      <button
        onClick={reset}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-bg-raised border border-bd-subtle text-slate-300 text-sm hover:bg-bg-hover transition-colors"
      >
        <RefreshCw size={13} />
        Try again
      </button>
    </div>
  );
}
