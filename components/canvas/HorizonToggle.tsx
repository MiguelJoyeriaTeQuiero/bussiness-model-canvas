"use client";

import { motion } from "motion/react";
import type { Horizon } from "@/lib/canvas-data";

const OPTIONS: { id: Horizon; label: string; year: string }[] = [
  { id: "present", label: "Hoy", year: "2025" },
  { id: "future", label: "Visión", year: "2030" },
];

export default function HorizonToggle({
  horizon,
  onChange,
}: {
  horizon: Horizon;
  onChange: (h: Horizon) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Horizonte temporal"
      className="inline-flex items-center gap-1 rounded-full border border-tinta/10 bg-white p-1.5 shadow-[0_8px_30px_-18px_rgba(6,42,67,0.5)]"
    >
      {OPTIONS.map((opt) => {
        const active = horizon === opt.id;
        const accent = opt.id === "present" ? "bg-azul" : "bg-oro";
        return (
          <button
            key={opt.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className="relative isolate rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 sm:px-5"
          >
            {active && (
              <motion.span
                layoutId="horizon-pill"
                className={`absolute inset-0 -z-10 rounded-full ${accent}`}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span
              className={`relative flex items-center gap-2 transition-colors ${
                active ? "text-white" : "text-tinta/55 hover:text-tinta"
              }`}
            >
              <span className="font-display font-semibold tracking-tight">
                {opt.label}
              </span>
              <span
                className={`text-xs tabular-nums ${
                  active ? "text-white/80" : "text-tinta/40"
                }`}
              >
                {opt.year}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
