"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useMagnetic } from "@/components/useMagnetic";
import type { CanvasBlock, Horizon } from "@/lib/canvas-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export const blockItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

function Tag({
  label,
  accent,
  dark,
}: {
  label: string;
  accent?: "default" | "azul" | "oro";
  dark?: boolean;
}) {
  let cls =
    "rounded-full border px-2.5 py-1 text-[0.68rem] font-medium leading-none whitespace-nowrap";
  if (dark) {
    cls += " border-white/20 bg-white/10 text-white/85";
    if (accent === "oro") cls = cls.replace("text-white/85", "text-oro-light");
  } else if (accent === "oro") {
    cls += " border-oro/45 bg-oro/15 text-[#8a6a32]";
  } else if (accent === "azul") {
    cls += " border-azul/30 bg-azul/10 text-azul-deep";
  } else {
    cls += " border-tinta/10 bg-crema/70 text-tinta/70";
  }
  return <span className={cls}>{label}</span>;
}

export default function Block({
  block,
  horizon,
  isActive,
  onOpen,
}: {
  block: CanvasBlock;
  horizon: Horizon;
  isActive: boolean;
  onOpen: (id: string) => void;
}) {
  const reduce = useReducedMotion();
  const mag = useMagnetic(0.18, 10);
  const dark = block.variant === "cost" || block.variant === "revenue";
  const accent: "azul" | "oro" = horizon === "present" ? "azul" : "oro";

  const visibleTags = block.tags.filter(
    (t) => t.horizon === "both" || t.horizon === horizon
  );

  // ── base surface by variant ──
  let surface =
    "group relative flex h-full w-full flex-col gap-3 rounded-2xl border p-5 text-left transition-shadow duration-300 cursor-pointer";

  if (block.variant === "value") {
    surface +=
      horizon === "present"
        ? " border-azul/45 bg-gradient-to-br from-white to-[#eef8ff] ring-1 ring-azul/10"
        : " border-oro/50 bg-gradient-to-br from-white to-[#fbf4e6] ring-1 ring-oro/10";
  } else if (block.variant === "revenue") {
    surface +=
      " border-white/10 bg-gradient-to-br from-snorkel to-azul text-white";
  } else if (block.variant === "cost") {
    surface += " border-white/10 bg-gradient-to-br from-tinta to-snorkel text-crema";
  } else {
    surface +=
      horizon === "present"
        ? " border-tinta/8 bg-white hover:border-azul/60"
        : " border-tinta/8 bg-white hover:border-oro/60";
  }

  if (isActive) {
    surface +=
      horizon === "present"
        ? " shadow-[0_22px_60px_-26px_rgba(0,153,242,0.65)]"
        : " shadow-[0_22px_60px_-26px_rgba(200,161,100,0.7)]";
  } else {
    surface += " shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-soft)]";
  }

  const numberColor = dark
    ? "text-white/55"
    : horizon === "present"
      ? "text-azul"
      : "text-oro";
  const titleColor = dark
    ? block.variant === "revenue"
      ? "text-oro-light"
      : "text-white"
    : "text-tinta";
  const summaryColor = dark ? "text-white/70" : "text-tinta/65";

  return (
    <motion.div
      variants={blockItem}
      className="min-w-0"
      style={dark ? undefined : { gridArea: block.area }}
    >
      <motion.div
        ref={mag.ref}
        onMouseMove={mag.onMouseMove}
        onMouseLeave={mag.onMouseLeave}
        style={reduce ? undefined : { x: mag.x, y: mag.y }}
        className="h-full"
      >
        <button
          type="button"
          aria-expanded={isActive}
          aria-label={`Ver detalle de ${block.title}`}
          onClick={() => onOpen(block.id)}
          className={surface}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span
                className={`eyebrow text-[0.6rem] ${numberColor}`}
                style={{ opacity: dark ? 0.9 : 0.75 }}
              >
                {block.number}
              </span>
              <span
                className={`font-display font-semibold leading-tight ${titleColor} ${
                  block.variant === "value" ? "text-xl" : "text-[1.05rem]"
                }`}
              >
                {block.title}
              </span>
            </div>
            <span className="text-xl opacity-70" aria-hidden>
              {block.icon}
            </span>
          </div>

          <p className={`text-[0.8rem] leading-relaxed ${summaryColor}`}>
            {block.summary[horizon]}
          </p>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {visibleTags.map((t) => (
              <Tag key={t.label} label={t.label} accent={t.accent} dark={dark} />
            ))}
          </div>

          <span
            className={`pointer-events-none absolute bottom-3 right-4 text-[0.6rem] font-semibold tracking-wider opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${
              dark ? "text-white/70" : horizon === "present" ? "text-azul" : "text-oro"
            }`}
          >
            VER DETALLE →
          </span>
        </button>
      </motion.div>
    </motion.div>
  );
}
