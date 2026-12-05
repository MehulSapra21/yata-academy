"use client";

import { useEffect, useState } from "react";
import { X, Sun, CloudRain } from "lucide-react";
import {
  supabase,
  isSupabaseConfigured,
  type CourtStatusRow,
} from "@/lib/supabase";

const DEFAULT_STATUS: Pick<
  CourtStatusRow,
  "is_open" | "status_label" | "message"
> = {
  is_open: true,
  status_label: "COURTS DRY",
  message:
    "All red clay courts open — Morning & Evening batches running on schedule.",
};

export default function CourtStatusBar() {
  const [visible, setVisible] = useState(true);
  const [status, setStatus] = useState(DEFAULT_STATUS);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let active = true;

    async function fetchCourtStatus() {
      const { data, error } = await supabase!
        .from("court_status")
        .select("is_open, status_label, message")
        .eq("id", 1)
        .single();

      if (!error && data && active) {
        setStatus({
          is_open: data.is_open,
          status_label: data.status_label,
          message: data.message,
        });
      }
    }

    fetchCourtStatus();

    return () => {
      active = false;
    };
  }, []);

  if (!visible) return null;

  const isOpen = status.is_open;

  return (
    <div
      className={`relative z-50 border-b px-4 py-2 text-xs text-chalk backdrop-blur-md transition-colors ${
        isOpen
          ? "border-clay/30 bg-clay-soft/90"
          : "border-amber-500/40 bg-amber-950/90"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex flex-1 items-center justify-center gap-2 text-center">
          <span
            className={`inline-flex h-2 w-2 shrink-0 rounded-full animate-pulse ${
              isOpen ? "bg-optic" : "bg-amber-400"
            }`}
          />
          {isOpen ? (
            <Sun className="hidden h-3.5 w-3.5 shrink-0 text-optic sm:block" />
          ) : (
            <CloudRain className="hidden h-3.5 w-3.5 shrink-0 text-amber-400 sm:block" />
          )}
          <p className="font-medium tracking-wide">
            <span
              className={`font-bold uppercase ${
                isOpen ? "text-optic" : "text-amber-300"
              }`}
            >
              {status.status_label}:
            </span>{" "}
            {status.message}
          </p>
        </div>

        <button
          onClick={() => setVisible(false)}
          aria-label="Dismiss court status"
          className="shrink-0 rounded p-1 text-chalk-muted transition hover:bg-charcoal-light hover:text-chalk cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}