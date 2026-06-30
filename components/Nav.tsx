"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Logo from "./Logo";

export default function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setSolid(v > 120);
  });

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-[100] transition-colors duration-300 ${
        solid
          ? "border-b border-tinta/8 bg-paper/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" aria-label="Te Quiero — inicio" className="flex items-center">
          <Logo className="h-5 w-auto text-azul" />
        </a>
        <div className="flex items-center gap-1 text-sm sm:gap-2">
          <a
            href="#marca"
            className="hidden rounded-full px-3 py-1.5 text-tinta/65 transition-colors hover:text-azul sm:block"
          >
            Marca
          </a>
          <a
            href="#canvas"
            className="hidden rounded-full px-3 py-1.5 text-tinta/65 transition-colors hover:text-azul sm:block"
          >
            Modelo
          </a>
          <a
            href="https://www.tequierojewels.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-tinta px-4 py-1.5 font-medium text-white transition-colors hover:bg-azul"
          >
            Web
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
