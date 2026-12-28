import { Database, Server } from "lucide-react";

import { cn } from "@/lib/utils";
import type { DataOrigin } from "@/types";

interface DataOriginNoticeProps {
  source: DataOrigin;
  label: string;
}

export function DataOriginNotice({ source, label }: DataOriginNoticeProps) {
  const isApi = source === "api";

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border border-[#0F4953]/15 bg-[#F9FCFB] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#0F4953]"
      role="status"
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          isApi ? "bg-[#0F4953]" : "bg-[#F98E6E]"
        )}
        aria-hidden="true"
      />
      {isApi ? (
        <Server className="h-3.5 w-3.5 text-[#0F4953]" aria-hidden="true" />
      ) : (
        <Database className="h-3.5 w-3.5 text-[#0F4953]" aria-hidden="true" />
      )}
      <span>
        {isApi ? `${label} · Live FastAPI` : `${label} · Verified Catalog`}
      </span>
    </div>
  );
}
