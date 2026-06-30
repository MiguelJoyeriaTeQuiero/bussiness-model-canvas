"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  TOP_BLOCKS,
  BOTTOM_BLOCKS,
  HORIZON_META,
  getBlock,
  type Horizon,
} from "@/lib/canvas-data";
import { Reveal } from "@/components/Reveal";
import HorizonToggle from "./HorizonToggle";
import Block from "./Block";
import DetailPanel from "./DetailPanel";

const gridContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

export default function BusinessCanvas() {
  const [horizon, setHorizon] = useState<Horizon>("present");
  const [activeId, setActiveId] = useState<string | null>(null);

  const meta = HORIZON_META[horizon];
  const accentText = horizon === "present" ? "text-azul" : "text-oro";
  const accentDot = horizon === "present" ? "bg-azul" : "bg-oro";

  return (
    <section id="canvas" className="relative bg-paper px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1320px]">
        {/* ── intro ── */}
        <div className="mb-10 flex flex-col gap-8 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <p className={`eyebrow mb-4 ${accentText}`}>Business Model Canvas</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="headline text-balance text-4xl text-tinta sm:text-5xl">
                Un modelo de negocio,{" "}
                <span className="text-azul">dos horizontes.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-tinta/65">
                Los nueve bloques del modelo de Te Quiero Jewels. Cambia entre la
                situación actual y la visión 2030 — y pulsa cualquier bloque para
                ver el detalle completo.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="shrink-0">
            <HorizonToggle horizon={horizon} onChange={setHorizon} />
          </Reveal>
        </div>

        {/* ── context line ── */}
        <div className="mb-6 flex items-center gap-2.5 text-sm text-tinta/55">
          <span className={`h-2 w-2 rounded-full ${accentDot}`} />
          <AnimatePresence mode="wait">
            <motion.span
              key={horizon}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <span className="font-medium text-tinta/75">
                {meta.label} · {meta.year}
              </span>{" "}
              — {meta.context}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* ── top canvas (7 blocks) ── */}
        <motion.div
          className="bmc-grid"
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
        >
          {TOP_BLOCKS.map((block) => (
            <Block
              key={block.id}
              block={block}
              horizon={horizon}
              isActive={activeId === block.id}
              onOpen={setActiveId}
            />
          ))}
        </motion.div>

        {/* ── bottom row (costes / ingresos) ── */}
        <motion.div
          className="bmc-bottom mt-3"
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-6% 0px" }}
        >
          {BOTTOM_BLOCKS.map((block) => (
            <Block
              key={block.id}
              block={block}
              horizon={horizon}
              isActive={activeId === block.id}
              onOpen={setActiveId}
            />
          ))}
        </motion.div>

        {/* ── legend ── */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-tinta/50">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-sm bg-azul" /> Situación 2025
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-sm bg-oro" /> Visión 2030
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-sm bg-snorkel" /> Ingresos y costes
          </span>
        </div>
      </div>

      <DetailPanel
        block={getBlock(activeId) ?? null}
        horizon={horizon}
        onClose={() => setActiveId(null)}
      />
    </section>
  );
}
