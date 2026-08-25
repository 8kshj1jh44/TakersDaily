"use client";

import { useEffect, useState } from "react";

const OPEN_HOUR = 8;
const CLOSE_HOUR = 21;

function getPSTParts() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const inMinutes = hour * 60 + minute;
  const isOpen =
    inMinutes >= OPEN_HOUR * 60 && inMinutes < CLOSE_HOUR * 60;
  return { isOpen, hour, minute };
}

type Tone = "dark" | "light";

const openTone: Record<Tone, string> = {
  dark: "border-matcha-light/40 bg-matcha-light/15 text-matcha-deep",
  light: "border-oat-cream/40 bg-oat-cream/15 text-oat-cream",
};

const closedTone: Record<Tone, string> = {
  dark: "border-amber-400/40 bg-amber-500/15 text-amber-700",
  light: "border-amber-200/50 bg-amber-300/20 text-amber-100",
};

export function StoreStatusBadge({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: Tone;
}) {
  const [status, setStatus] = useState<{ isOpen: boolean }>(() =>
    getPSTParts()
  );

  useEffect(() => {
    const timer = setInterval(() => setStatus(getPSTParts()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const open = status.isOpen;

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
        open ? openTone[tone] : closedTone[tone]
      } ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5">
        <span
          className={`absolute inline-flex h-full w-full rounded-full ${
            open ? "animate-ping bg-matcha-light opacity-75" : "bg-amber-500"
          }`}
        />
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            open ? "bg-matcha-light" : "bg-amber-500"
          }`}
        />
      </span>
      {open
        ? "Open Now • Whisking until 9:00 PM"
        : "Closed for the night • Back tomorrow at 8:00 AM"}
    </span>
  );
}