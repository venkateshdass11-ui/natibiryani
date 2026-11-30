"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus } from "@/lib/restaurant";

export default function LiveStatusChip({
  variant = "dark",
}: {
  variant?: "dark" | "light";
}) {
  const [status, setStatus] = useState<OpenStatus>({
    isOpen: false,
    label: "Opens 12:30 PM",
  });

  useEffect(() => {
    setStatus(getOpenStatus(new Date()));
  }, []);

  if (variant === "light") {
    return (
      <div className="inline-flex items-center gap-2 rounded-[980px] bg-white px-4 py-1.5 text-[13px] text-[var(--text)] shadow-xs">
        <span
          className={`h-2 w-2 rounded-full ${
            status.isOpen ? "bg-emerald-500" : "bg-amber-500"
          }`}
          aria-hidden="true"
        />
        <span>{status.label}</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-[980px] bg-white/10 px-4 py-1.5 text-[13px] text-[#f5f5f7]">
      <span
        className={`h-2 w-2 rounded-full ${
          status.isOpen ? "bg-emerald-400" : "bg-amber-400"
        }`}
        aria-hidden="true"
      />
      <span>{status.label}</span>
    </div>
  );
}
