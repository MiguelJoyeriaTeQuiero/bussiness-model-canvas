"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import Logo from "./Logo";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-paper px-6 pb-24 pt-28"
    >
      {/* ── animated brand aurora ── */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <motion.div
          className="absolute -left-[10%] top-[-15%] h-[55vw] w-[55vw] rounded-full blur-[90px]"
          style={{ background: "radial-gradient(circle, rgba(0,153,242,0.28), transparent 65%)" }}
          animate={reduce ? undefined : { x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-[8%] bottom-[-20%] h-[50vw] w-[50vw] rounded-full blur-[90px]"
          style={{ background: "radial-gradient(circle, rgba(200,161,100,0.26), transparent 65%)" }}
          animate={reduce ? undefined : { x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="eyebrow mb-9 text-snorkel"
        >
          Te Quiero Jewels · desde 1988
        </motion.p>

        {/* logo mask reveal */}
        <div className="mb-10 overflow-hidden px-2">
          <motion.div
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
          >
            <Logo className="h-auto w-[min(78vw,440px)] text-azul" />
          </motion.div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
          className="headline text-balance text-4xl text-tinta sm:text-5xl md:text-6xl"
        >
          Reivindicando el valor
          <br />
          de <span className="text-oro">lo accesible</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
          className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-tinta/60 sm:text-lg"
        >
          Lo accesible no es barato, es valioso. El modelo de negocio de una
          joyería que democratiza el lujo —{" "}
          <span className="whitespace-nowrap font-medium text-tinta">2025 → 2030</span>.
        </motion.p>

        <motion.a
          href="#canvas"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
          className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-azul px-7 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_-14px_rgba(0,153,242,0.7)] transition-transform hover:scale-[1.03]"
        >
          Explorar el modelo
          <span className="transition-transform group-hover:translate-y-0.5">↓</span>
        </motion.a>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
        aria-hidden
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-tinta/25 p-1.5"
        >
          <span className="h-1.5 w-1 rounded-full bg-tinta/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
