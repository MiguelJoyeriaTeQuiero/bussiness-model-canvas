"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { CanvasBlock, Horizon } from "@/lib/canvas-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function DetailPanel({
  block,
  horizon,
  onClose,
}: {
  block: CanvasBlock | null;
  horizon: Horizon;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Scroll lock + ESC + focus management while open.
  useEffect(() => {
    if (!block) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [block, onClose]);

  const accent = horizon === "present" ? "text-azul" : "text-oro";
  const accentBg = horizon === "present" ? "bg-azul" : "bg-oro";

  return (
    <AnimatePresence>
      {block && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* backdrop */}
          <button
            aria-label="Cerrar detalle"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-tinta/55 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-paper p-7 shadow-[0_40px_120px_-30px_rgba(6,42,67,0.6)] sm:rounded-3xl sm:p-10"
          >
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-tinta/10 text-tinta/60 transition-colors hover:bg-crema hover:text-tinta"
            >
              ✕
            </button>

            <header className="mb-7 flex items-center gap-4 border-b border-tinta/10 pb-6 pr-10">
              <span className="text-4xl" aria-hidden>
                {block.icon}
              </span>
              <div>
                <div className="mb-1.5 flex items-center gap-2">
                  <span className={`inline-block h-1.5 w-1.5 rounded-full ${accentBg}`} />
                  <span className={`eyebrow text-[0.62rem] ${accent}`}>
                    {block.content[horizon].label}
                  </span>
                </div>
                <h2
                  id="detail-title"
                  className="font-display text-2xl font-bold leading-none text-tinta sm:text-3xl"
                >
                  {block.title}
                </h2>
                <p className="mt-1.5 text-sm text-tinta/55">{block.subtitle}</p>
              </div>
            </header>

            <div className="grid gap-8 sm:grid-cols-2">
              {block.content[horizon].sections.map((section) => (
                <section key={section.title}>
                  <h3 className={`eyebrow mb-3 text-[0.66rem] ${accent}`}>
                    {section.title}
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {section.items.map((item, i) => (
                      <li
                        key={i}
                        className="relative pl-4 text-[0.86rem] leading-relaxed text-tinta/80"
                      >
                        <span
                          className={`absolute left-0 top-[0.55em] h-1 w-1 rounded-full ${accentBg}`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
