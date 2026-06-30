"use client";

import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const PILLARS = [
  {
    k: "Propósito",
    v: "Reivindica lo accesible como valor. Se desmarca del elitismo clásico de la joyería.",
  },
  {
    k: "Rol de la marca",
    v: "Aliada cotidiana, cercana y transparente. Democratiza el lujo sin perder valor ni credibilidad.",
  },
  {
    k: "Discurso de marca",
    v: "Una narrativa orgullosa, honesta y emocional, construida sobre la autenticidad.",
  },
  {
    k: "Legado",
    v: "Desde 1988 como sello de confianza, experiencia y coherencia en el posicionamiento.",
  },
];

export default function BrandStory() {
  return (
    <section
      id="marca"
      className="relative overflow-hidden bg-gradient-to-b from-snorkel to-tinta px-6 py-28 text-white sm:px-10 sm:py-36"
    >
      {/* ghost year */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 top-6 select-none font-display text-[26vw] font-extrabold leading-none text-white/[0.04] sm:top-10"
      >
        1988
      </span>

      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <p className="eyebrow mb-8 text-oro">Identidad de marca</p>
        </Reveal>

        <Reveal delay={0.05}>
          <blockquote className="headline max-w-4xl text-balance text-3xl leading-[1.05] sm:text-5xl md:text-[3.4rem]">
            “Lo accesible no es barato, <span className="text-oro">es valioso</span>.
            Lo auténtico no tiene por qué ser exclusivo.”
          </blockquote>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65">
            Te Quiero existe para que cada persona pueda expresar su identidad a
            través de una joya — con la confianza de una marca que lleva
            haciéndolo desde 1988.
          </p>
        </Reveal>

        <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <RevealItem key={p.k} className="bg-snorkel/60 p-7 backdrop-blur-sm">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-oro" />
                <h3 className="eyebrow text-[0.66rem] text-oro-light">{p.k}</h3>
              </div>
              <p className="text-sm leading-relaxed text-white/80">{p.v}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
